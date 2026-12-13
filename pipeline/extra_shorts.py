# Example (2026-12-13): extra 9:16 Shorts with Vietnamese subtitles from finished long videos. Edit jobs[] and the VI dictionary; run from a folder with fonts/ (Gelasio.ttf, OpenSans.ttf) and the source mp4s. Uses pipeline/hook_clip.py. Find cut points with speech_onset.py.
import json, subprocess, sys
FL=[c for s in json.load(open('/home/claude/channel-media/videos/flannan-isles-coat/remotion/timeline.json'))['scenes'] for c in s['caps']]
YU=[c for s in json.load(open('/home/claude/channel-media/videos/yu-great-flood/papercut/timeline.json'))['scenes'] for c in s['caps']]
YUVI=json.load(open('/home/claude/yu/vi.json'))
FLVI={
"In 1965, an American book on sea mysteries printed dramatic log entries.":"Năm 1965, một cuốn sách Mỹ về bí ẩn biển cả in ra những trang nhật ký đầy kịch tính.",
"A terrible storm.":"Một cơn bão khủng khiếp.",
"McArthur weeping.":"McArthur khóc.",
"The keepers praying.":"Những người gác đèn cầu nguyện.",
"A last line about God watching over all.":"Dòng cuối nói Chúa đang dõi theo tất cả.",
"The writer Mike Dash traced them to a 1929 magazine story signed by an author who,":"Nhà văn Mike Dash lần ra chúng từ một truyện trên tạp chí năm 1929, ký tên một tác giả",
"it seems, never existed.":"dường như chưa từng tồn tại.",
"The real log stopped on the thirteenth of December,":"Nhật ký thật dừng ở ngày 13 tháng 12,",
"with weather notes chalked on a slate until nine in the morning of the fifteenth.":"kèm ghi chép thời tiết bằng phấn trên bảng đá tới 9 giờ sáng ngày 15.",
"most likely to check the storm damage or secure their equipment.":"nhiều khả năng để kiểm tra thiệt hại do bão hoặc chằng buộc thiết bị.",
"Readings, not prayers.":"Số đo, không phải lời cầu nguyện.",
"The west landing sits in a narrow cleft that ends in a cave.":"Bến phía tây nằm trong một khe đá hẹp, cuối khe là một hang.",
"In a heavy swell, the sea can rush up a cleft like that far higher than anyone expects.":"Khi sóng lừng lớn, nước biển có thể dâng lên khe như thế cao hơn mọi người tưởng.",
"Muirhead believed an extra large sea swept them off.":"Muirhead tin rằng một con sóng cực lớn đã cuốn họ đi.",
"And McArthur?":"Còn McArthur?",
"He stayed behind, then ran out without his coat.":"Anh ở lại, rồi chạy ra ngoài mà không kịp mặc áo khoác.",
"Keepers were not allowed to leave the light unattended.":"Người gác đèn không được phép bỏ ngọn đèn không người trông.",
"Something made him break that rule, fast.":"Có điều gì đó khiến anh phá luật ấy, rất vội.",
"The likeliest guess is that he saw a wave building, or saw his friends in trouble,":"Khả năng cao nhất là anh thấy một con sóng đang dâng, hoặc thấy đồng đội gặp nạn,",
"and ran down to help.":"và chạy xuống giúp.",
"The coat on the peg is the trace of that moment.":"Chiếc áo khoác trên móc là dấu vết của khoảnh khắc ấy.",
}
def ts(x): return f"0:{int(x//60):02d}:{x%60:05.2f}"
def ass(rows,path):
    hdr=open('/home/claude/yu/clip2-vi.ass').read().split('[Events]')[0]
    open(path,'w').write(hdr+"[Events]\nFormat: Layer, Start, End, Style, Name, MarginL, MarginR, MarginV, Effect, Text\n"+"".join(f"Dialogue: 0,{ts(a)},{ts(b)},VI,,0,0,0,,{x}\n" for a,b,x in rows))
def rows(caps,vi,ss,to,lead=0.0):
    r=[]
    for c,v in zip(caps,vi):
        a=c['from']/30+lead; b=c['to']/30+0.13+lead
        if b>ss+0.4 and a<to-0.4: r.append([max(0,a-ss),min(to,b)-ss,v])
    for i in range(len(r)-1): r[i][1]=min(r[i][1],r[i+1][0]-0.02)
    return [tuple(x) for x in r]
jobs=[
 ('flannan.mp4',125.39,155.0,'The famous Flannan Isles logbook was a fake','fl-log',FL,None),
 ('flannan.mp4',230.61,262.2,'What really took the Flannan Isles keepers?','fl-wave',FL,None),
 ('yu.mp4',151.14,198.3,'In 2007, a geologist found a lake that should not exist','yu-dam',YU,YUVI),
 ('yu.mp4',50.62,86.0,'A god stole soil that never stops growing','yu-soil',YU,YUVI),
]
for src,ss,to,hook,name,caps,vi in jobs:
    if vi is None:
        vi=[FLVI.get(c['text'],'') for c in caps]
    r=[x for x in rows(caps,vi,ss,to) if x[2]]
    missing=[c['text'] for c,v in zip(caps,vi) if not v and c['from']/30<to and c['to']/30>ss]
    if missing: print('MISSING',name,missing); sys.exit(1)
    ass(r,f'{name}.ass')
    subprocess.run(['python3','/home/claude/channel-media/pipeline/hook_clip.py',src,str(ss),str(to),hook,f'{name}-base.mp4','fonts','1600'],check=True)
    subprocess.run(['ffmpeg','-v','error','-y','-i',f'{name}-base.mp4','-vf',f'ass={name}.ass','-c:v','libx264','-crf','21','-preset','veryfast','-maxrate','7000k','-bufsize','14000k','-pix_fmt','yuv420p','-c:a','copy','-movflags','+faststart',f'{name}.mp4'],check=True)
    print(name,'ok',len(r))
