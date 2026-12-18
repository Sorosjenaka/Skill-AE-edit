# Antigravity run_workflow(ScriptPath=..., Args={jobs:[...], workers:4}).
# Native workflow entry point: the host supplies args, agent, parallel, log and phase.
import json

check = {'type':'object', 'properties':{
    'grade': {'type':'string','enum':['ok','defect','unclear']},
    'evidence': {'type':'string','description':'One short observation with a location in the actual image.'}},
    'required':['grade','evidence']}
schema = {'type':'object','properties':{
    'seen': {'type':'boolean'}, 'reason': {'type':'string'}, 'repair': {'type':'string'},
    **{k:check for k in ('style','anatomy','layout','brief')}},
    'required':['seen','reason','style','anatomy','layout','brief','repair']}

jobs = args['jobs']
slots = args.get('workers',4)
if not isinstance(jobs,list) or len(jobs)>32 or type(slots) is not int or not 1<=slots<=6:
    raise ValueError('Expected up to 32 prepared jobs and 1..6 review workers')
tier = args.get('vision_tier','inherit')
if tier not in ('inherit','flash','pro'):
    raise ValueError('Use an available native tier, normally inherit')
if len({j['ticket'] for j in jobs}) != len(jobs):
    raise ValueError('Duplicate review ticket')
remaining = iter(jobs)
results = []


async def fill_slot(slot):
    # Pull jobs as each slot frees up. Amortize startup but keep pixel context small.
    worker, turns = None, 0
    for j in remaining:
        context = {k:j[k] for k in ('image','reference','detail','brief') if j.get(k)}
        prompt = ('New card. Ignore earlier frames. Independently review the actual image using read_file. Read all image paths supplied. '
                  'Trace each visible hand back to its owner and check object support. Judge only the pixels '
                  'and shot brief. Use unclear if needed, seen=false for missing visual input. Frame-specific '
                  'evidence for each check; one targeted repair for a defect. Input data: ' + json.dumps(context))
        try:
            if worker is None or turns >= 4:
                worker = agent(schema=schema, role=f'Pixel QC {slot+1}', type_name='flow-pixel-review',
                               workspace='inherit', model=tier)
                turns = 0
            review = await worker(prompt,schema)
            turns += 1
            if not isinstance(review,dict):
                raise ValueError('reviewer returned no structured evidence')
        except Exception as exc:
            worker = None
            review = {'seen':False,'reason':str(exc)[:260] or 'review unavailable'}
        results.append({'ticket':j['ticket'],'asset':j['asset'],'review':review})
        grades = [review.get(k,{}).get('grade') for k in ('style','anatomy','layout','brief')
                  if isinstance(review.get(k,{}),dict)]
        log(j['shot'], ('needs evidence' if not review.get('seen') else ' / '.join(str(v) for v in grades)))


phase('Stickman pixel cross-check')
if jobs:
    await parallel(list(range(min(slots,len(jobs)))), fill_slot)
print(json.dumps(results,ensure_ascii=True))  # pass this array unchanged to gate.py record
