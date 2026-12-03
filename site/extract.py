import re,html,sys
def text(path):
    s=open(path,encoding='utf-8',errors='ignore').read()
    s=re.sub(r'<script[^>]*>.*?</script>','',s,flags=re.S)
    s=re.sub(r'<style[^>]*>.*?</style>','',s,flags=re.S)
    s=re.sub(r'<svg[^>]*>.*?</svg>','',s,flags=re.S)
    s=re.sub(r'<(br|/p|/div|/h[1-6]|/li|/section|/button|/a|/label|/option|/span)>','\n',s)
    s=re.sub(r'<[^>]+>','',s)
    s=html.unescape(s)
    out=[];prev=None
    for l in (x.strip() for x in s.split('\n')):
        if l and l!=prev: out.append(l)
        prev=l
    return out
for l in text(sys.argv[1]): print(l)
