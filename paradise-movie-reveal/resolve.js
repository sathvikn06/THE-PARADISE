import https from 'https';

const getFinalUrl = (url) => {
  return new Promise((resolve, reject) => {
    https.get(url, (res) => {
      if (res.statusCode >= 300 && res.statusCode < 400 && res.headers.location) {
        resolve(res.headers.location);
      } else {
        resolve(url);
      }
    }).on('error', reject);
  });
};

const fetchHtml = (url) => {
    return new Promise((resolve, reject) => {
        https.get(url, (res) => {
            let data = '';
            res.on('data', chunk => data += chunk);
            res.on('end', () => resolve(data));
        }).on('error', reject);
    });
}

(async () => {
    try {
        const url1 = await getFinalUrl('https://pin.it/449JTEbBg');
        console.log('Final URL 1:', url1);
        const html1 = await fetchHtml(url1);
        const match1 = html1.match(/<meta property="og:image" content="([^"]+)"/);
        console.log('Image 1:', match1 ? match1[1] : 'not found');
        
        const url2 = await getFinalUrl('https://pin.it/3Ghnbg7sB');
        console.log('Final URL 2:', url2);
        const html2 = await fetchHtml(url2);
        const match2 = html2.match(/<meta property="og:image" content="([^"]+)"/);
        console.log('Image 2:', match2 ? match2[1] : 'not found');
    } catch (e) {
        console.error(e);
    }
})();
