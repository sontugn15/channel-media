S=/home/claude/xikhar/pixelcore/skills/pixelcore; python3 briefs.py; for n in palace hall; do node $S/scripts/refkit.mjs plan --brief film/$n.brief.json --out film/$n.plan.json >/dev/null; done
rm -f f_*.png; for s in "$@"; do SHOT=${s%:*} timeout 100 node dbg.mjs film low f_${s%:*} $(echo ${s#*:}|tr , ' ') | grep -v "404\|cap ms\|px$"; done; montage f_*.png -tile 2x -geometry 960x+4+4 m.png
