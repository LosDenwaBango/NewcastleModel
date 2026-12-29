python3 -c "
import re;s=open('site/index.html').read();i=s.index('<script type=\"module\">')+22;open('/tmp/p.mjs','w').write(s[i:s.rindex('</script>')])"
node --check /tmp/p.mjs 2>&1 | cut -c1-300 | head -8
