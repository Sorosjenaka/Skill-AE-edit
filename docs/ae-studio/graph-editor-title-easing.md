# Ease a title without retiming it

Use this when the title starts and ends in the right place at the right time, but the move feels wrong. If its path, cut timing, or destination is wrong, resolve that first; the Speed Graph is not a path editor.

## Procedure

1. Preserve A, the working version, and duplicate it as B. Record the first and last Position keyframe frames and coordinates, the frame rate, and the length of the hold after landing. Change only temporal interpolation in B.
2. Select both Position keys. Choose **Keyframe Assistant > Easy Ease** for a two-key, rest-to-rest move. Open the Timeline's **Graph Editor**, then **Graph Type and Options > Edit Speed Graph**. For ordinary Position, pixels per second (px/sec) on the vertical axis means Speed Graph; a pixel coordinate axis means Value Graph. Fit the graph to show both keys and the full peak.
3. Select or box-select both graph keys to reveal the influence handles. Move the handles horizontally, not the keyframe nodes. To make the title get moving quickly and settle gently, shorten the first key's outgoing influence and/or extend the last key's incoming influence. Change one handle at a time. Confirm both endpoints stay at 0 px/sec and the peak moves earlier. If the move hangs and then snaps, check for too much outgoing influence at the start, which can push the peak late.
4. Preview A and B at the composition's frame rate with identical motion-blur settings. Start playback before the entrance and watch through the hold. Check actual playback speed in the Info panel; if it is not real-time, cache the range or lower preview resolution without changing composition fps. Frame-step to check position and direction; the speed curve alone does not prove the title never overshoots.

## Original drill: a quick title that settles cleanly

Make a 1920 × 1080, 30 fps, two-second practice comp. Create a plain text title. Set Position from (760, 540) at frame 0 to (960, 540) at frame 18; leave it still through frame 30. Use ordinary Easy Ease in A. Duplicate the comp and shape only B's Speed Graph for an early peak and long settle. Keep motion blur off for the first comparison.

**Pass:** A and B keep exactly the same keyframe frames and coordinates. B peaks by frame 6 and has traveled at least 20 px farther than A by frame 6. From frames 0–18, frame-step B and confirm X never reverses or goes outside 760–960, and Y remains 540. Frames 18, 24, and 30 must read (960, 540). Both endpoint speeds remain 0 px/sec. Keep the sharper entrance only if the title is readable on a full-speed preview.

## Fallback

If the handles are missing, verify the graph type, Easy Ease keys, and selection. If dragging is imprecise, use **Keyframe Velocity** for the first key's outgoing and last key's incoming influence, keeping both speeds at zero. If the graph is still ambiguous, use frame-by-frame Position values to check progress or return to A. Do not claim a tested edit if After Effects was unavailable.

## Reference

- [Adobe TV: Master Dynamic Keyframe Animation with the Graph Editor](https://video.tv.adobe.com/v/25849/); the graph switches at about 01:54, shows a late peak at 02:56–03:00 and an early peak at 03:28–03:31. Around 03:45–04:05 the Info panel shows that the composition preview is not yet real-time.
- [Adobe: Apply and control speed changes](https://helpx.adobe.com/after-effects/desktop/animate-in-after-effects/speed-between-keyframes/speed.html) for current control names and velocity behavior.
