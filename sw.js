const prefix = "maija-" + self.registration.scope;
const version = prefix + "32b62d9b0fedc2";
const files = ["assets.json","index.html","manifest.webmanifest","quest.json","index-BWr20lHa.css","index-ndKTWmg2.js","manifest.json","aurora.svg","castle.svg","club.svg","stage.svg","studio.svg","maija.svg","bunny.svg","flowers.svg","fox.svg","mushroom.svg","apple.svg","berry.svg","bloom0.svg","bloom1.svg","bloom2.svg","bloom3.svg","bloom4.svg","bloom5.svg","bloom6.svg","breakfast.svg","butterfly.svg","curtains.svg","fir.svg","flower.svg","gem.svg","gift.svg","heart.svg","lilac.svg","magic.svg","mint.svg","moon.svg","pearl.svg","pjs.svg","rose.svg","sled.svg","sleepy.svg","snowman.svg","star.svg","story.svg","wake.svg","wings.svg","penguin.svg","unicorn.svg","grass.svg","atlas.svg","crown.svg","flake.svg","home.svg","icon192.png","icon512.png","kingdom.jpg","mic.svg","music.svg","rainbow.svg","sun.svg","voice.svg","welcome.jpg"];
self.addEventListener("install", (e) =>
  e.waitUntil(
    caches
      .open(version)
      .then((c) =>
        c.addAll(files.map((file) => new Request(file, { cache: "reload" }))),
      )
      .then(() => self.skipWaiting()),
  ),
);
self.addEventListener("activate", (e) =>
  e.waitUntil(
    (async () => {
      for (const key of await caches.keys())
        if (key.startsWith(prefix) && key !== version) await caches.delete(key);
      await self.clients.claim();
    })(),
  ),
);
self.addEventListener("fetch", (e) => {
  if (e.request.method === "GET")
    e.respondWith(
      (async () => {
        const cache = await caches.open(version);
        return (
          (await cache.match(
            e.request.mode === "navigate" ? "index.html" : e.request,
            { ignoreVary: true },
          )) || fetch(e.request)
        );
      })(),
    );
});
