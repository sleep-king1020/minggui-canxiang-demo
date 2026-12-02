(function () {
  'use strict';

  const originalFetch = window.fetch.bind(window);
  const assets = {
    'index.pck': { parts: 11, size: 170228416, type: 'application/octet-stream' },
    'index.wasm': { parts: 3, size: 39514754, type: 'application/wasm' },
  };

  window.fetch = function (input, options) {
    const url = new URL(typeof input === 'string' ? input : input.url, location.href);
    const name = url.pathname.split('/').pop();
    const asset = assets[name];
    if (!asset || url.pathname !== new URL(name, location.href).pathname) {
      return originalFetch(input, options);
    }

    const stream = new ReadableStream({
      async start(controller) {
        try {
          for (let i = 0; i < asset.parts; i += 1) {
            const part = `${name}.${String(i).padStart(3, '0')}`;
            const response = await originalFetch(new URL(part, location.href), options);
            if (!response.ok || !response.body) {
              throw new Error(`资源下载失败：${part}（HTTP ${response.status}）`);
            }
            const reader = response.body.getReader();
            while (true) {
              const { done, value } = await reader.read();
              if (done) break;
              controller.enqueue(value);
            }
          }
          controller.close();
        } catch (error) {
          controller.error(error);
        }
      },
    });

    return Promise.resolve(new Response(stream, {
      status: 200,
      headers: {
        'Content-Type': asset.type,
        'Content-Length': String(asset.size),
      },
    }));
  };
}());
