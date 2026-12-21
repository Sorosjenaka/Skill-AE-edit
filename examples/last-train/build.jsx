// Run with File > Scripts > Run Script File. Does not save or render the project.
(function () {
    #include "tracks.jsxinc"
    var base = new File($.fileName).parent;
    var fps = 30, frames = 360, folder, comp;
    function source(path) {
        var f = new File(base.fsName + "/" + path);
        if (!f.exists) throw new Error("Missing " + f.fsName);
        var opts = new ImportOptions(f);
        opts.sequence = false;
        var item = app.project.importFile(opts);
        item.parentFolder = folder;
        return item;
    }
    function addTrack(track) {
        var item = source("art/" + track.name + ".png");
        var layer = comp.layers.add(item, frames / fps);
        layer.name = track.name;
        layer.inPoint = track.start / fps;
        layer.outPoint = track.end / fps;
        var tr = layer.property("ADBE Transform Group");
        var pos = tr.property("ADBE Position");
        var rot = tr.property("ADBE Rotate Z");
        var op = tr.property("ADBE Opacity");
        tr.property("ADBE Anchor Point").setValue([item.width / 2, item.height / 2]);
        for (var i = 0; i < track.keys.length; i++) {
            var key = track.keys[i], t = key[0] / fps;
            pos.setValueAtTime(t, [key[1] + item.width / 2, key[2] + item.height / 2]);
            rot.setValueAtTime(t, key[3]);
            op.setValueAtTime(t, key[4]);
        }
        var props = [pos, rot, op], linear = KeyframeInterpolationType.LINEAR;
        for (var j = 0; j < props.length; j++) {
            for (var k = 1; k <= props[j].numKeys; k++) {
                props[j].setInterpolationTypeAtKey(k, linear, linear);
                if (j === 0) pos.setSpatialTangentsAtKey(k, [0, 0], [0, 0]);
            }
        }
    }
    if (!app.project) app.newProject();
    app.beginUndoGroup("Kereta Terakhir");
    try {
        folder = app.project.items.addFolder("Kereta Terakhir");
        comp = app.project.items.addComp("Kereta Terakhir / 30", 1280, 720, 1, frames / fps, fps);
        comp.parentFolder = folder;
        for (var i = 0; i < trainTracks.length; i++) addTrack(trainTracks[i]);
        comp.layers.add(source("sound.wav"));
        var cues = [[0,"Peron"],[78,"J-cut / bel"],[90,"Jam ke bulan"],[135,"Kereta"],[161,"Judul"],[312,"Tahan"]];
        for (var n = 0; n < cues.length; n++) {
            comp.markerProperty.setValueAtTime(cues[n][0] / fps, new MarkerValue(cues[n][1]));
        }
        comp.openInViewer();
    } finally {
        app.endUndoGroup();
    }
})();
