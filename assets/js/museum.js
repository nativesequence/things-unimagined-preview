/* The reference renderer owns the frame loop and canvas. */
(() => {
    // Keep the original pointer renderer. Share samples only with other test tabs
    // in this browser profile and on this test origin.
    const channel = typeof BroadcastChannel === "function"
        ? new BroadcastChannel("things-unimagined-trails")
        : null;
    const id = crypto.randomUUID?.() ?? String(Math.random());
    const peers = new Map();
    if (channel) channel.onmessage = ({ data }) => {
        if (!data || data.id === id || !Array.isArray(data.position) ||
            !data.position.every(Number.isFinite) || !Array.isArray(data.velocity) ||
            !data.velocity.every(Number.isFinite) || typeof data.color !== "string") return;
        const now = performance.now();
        for (const [peer, lastSeen] of peers) if (now - lastSeen > 2500) peers.delete(peer);
        if (!peers.has(data.id) && peers.size >= 2) return;
        peers.set(data.id, now);
        window.dispatchEvent(new CustomEvent("museum-trail", { detail: data }));
    };
    window.museumTrailSample = (position, velocity, color) => {
        channel?.postMessage({id, position: [position.x, position.y, position.z],
            velocity: [velocity.x, velocity.y, velocity.z], color});
    };
})();

/* The comparison control is shown only when a spine study is opened. */
(() => {
    const choices = new Map([
        ["helix", {label: "Double helix", shader: 1}],
        ["vortex", {label: "Vortex", shader: 2}],
        ["wormhole", {label: "Wormhole", shader: 3}],
        ["original", {label: "Original", shader: 0}],
    ]);
    const query = new URL(location.href).searchParams;
    const requested = query.get("spine");
    const selected = choices.has(requested) ? requested : "wormhole";
    window.museumSpineVariant = choices.get(selected).shader;
    if (!requested) return;

    window.addEventListener("DOMContentLoaded", () => {
        const style = document.createElement("style");
        style.textContent = [
            ".museum-spine-control{position:fixed;z-index:10001;display:flex;align-items:center;gap:.65rem;",
            "right:max(16px,env(safe-area-inset-right));bottom:max(16px,env(safe-area-inset-bottom));",
            "padding:.35rem .6rem;border:1px solid #6ba5a389;border-radius:12px;",
            "background:#10191ded;color:#e0fff6;font:14px nbarchitekt,monospace}",
            ".museum-spine-control select{min-height:44px;border:0;background:#10191d;color:inherit;font:inherit}",
            "@media (max-width:600px){.museum-spine-control{right:max(12px,env(safe-area-inset-right));",
            "bottom:max(88px,calc(env(safe-area-inset-bottom) + 78px));gap:.4rem;padding:.2rem .5rem;font-size:12px}}",
        ].join("");
        document.head.append(style);

        const label = document.createElement("label");
        label.className = "museum-spine-control";
        label.textContent = "Spine";
        const select = document.createElement("select");
        for (const [value, choice] of choices) {
            select.add(new Option(choice.label, value));
        }
        select.value = selected;
        select.addEventListener("change", () => {
            const choice = choices.get(select.value);
            window.museumSpineVariant = choice.shader;
            window.dispatchEvent(new CustomEvent("museum-spine-change", {detail: choice.shader}));
            if (window.Utils?.addQuery) window.Utils.addQuery("spine", select.value);
            else {
                const url = new URL(location.href);
                url.searchParams.set("spine", select.value);
                history.replaceState(history.state, "", url);
            }
        });
        label.append(select);
        document.body.append(label);
    }, {once: true});
})();

/* The gallery sculpture uses the viewport-scale dimensions of the original spine. */
window.museumExhibitSpine = function (variant) {
    const positions = [];
    const normals = [];
    const uv = [];
    const indices = [];
    const sides = 12;
    const tau = 2 * Math.PI;
    const top = 4.35;
    const span = 26.2;

    function addTube(sample, steps, thickness) {
        const start = positions.length / 3;
        const stride = sides + 1;

        for (let i = 0; i <= steps; i++) {
            const t = i / steps;
            const [x, y, z, rx, rz] = sample(t);
            const delta = 0.0001;
            const before = sample(Math.max(0, t - delta));
            const after = sample(Math.min(1, t + delta));
            const length = Math.hypot(after[0] - before[0], after[1] - before[1], after[2] - before[2]);
            const tx = (after[0] - before[0]) / length;
            const ty = (after[1] - before[1]) / length;
            const tz = (after[2] - before[2]) / length;
            const dot = tx * rx + tz * rz;
            const radialLength = Math.hypot(rx - dot * tx, -dot * ty, rz - dot * tz);
            const ax = (rx - dot * tx) / radialLength;
            const ay = -dot * ty / radialLength;
            const az = (rz - dot * tz) / radialLength;
            const bx = ty * az - tz * ay;
            const by = tz * ax - tx * az;
            const bz = tx * ay - ty * ax;
            const radius = typeof thickness === "function" ? thickness(t) : thickness;

            for (let side = 0; side <= sides; side++) {
                const u = side / sides;
                const cos = Math.cos(tau * u);
                const sin = Math.sin(tau * u);
                const nx = cos * ax + sin * bx;
                const ny = cos * ay + sin * by;
                const nz = cos * az + sin * bz;
                positions.push(x + radius * nx, y + radius * ny, z + radius * nz);
                normals.push(nx, ny, nz);
                uv.push(u, t);
                if (i === steps || side === sides) continue;
                const a = start + i * stride + side;
                indices.push(a, a + 1, a + stride, a + 1, a + stride + 1, a + stride);
            }
        }
    }

    function point(radius, y, angle) {
        const cos = Math.cos(angle);
        const sin = Math.sin(angle);
        return [radius * cos, y, radius * sin, cos, sin];
    }

    if (variant === 1) {
        for (let strand = 0; strand < 2; strand++) {
            addTube(t => point(0.94, top - span * t, tau * 3.3 * t + Math.PI * strand), 144, 0.195);
        }
    } else if (variant === 2) {
        for (let strand = 0; strand < 3; strand++) {
            addTube(t => {
                const radius = 0.32 + 0.93 * Math.pow(1 - t, 0.78);
                const angle = tau * (1.30 * t + 2.55 * t * t + strand * 0.06);
                return point(radius, top - span * t, angle);
            }, 160, t => (0.15 - 0.055 * t) * (1 - 0.13 * strand));
        }
    } else {
        // Unindexed GL_POINTS field on the narrowed open-ended hourglass — bypasses the 16-bit index limit
        // and pairs with matcap3.png bokeh shading in MuseumWormhole.glsl to match the adjacent particle cloud.
        const halfHeight = 2.48;
        const waist = 0.52;
        const mouth = 1.60;
        const center = -3.16;
        const flarePower = 3.55;
        const radiusAt = height => waist + (mouth - waist) * Math.pow(Math.abs(height), flarePower);

        const isCompact = typeof window !== "undefined"
            && Math.min(window.innerWidth || 1280, window.innerHeight || 800) < 768;
        const particleCount = isCompact ? 26000 : 42000;
        const posArr = new Float32Array(particleCount * 3);
        const paramArr = new Float32Array(particleCount * 3);
        const uvArr = new Float32Array(particleCount * 2);
        const randArr = new Float32Array(particleCount * 4);

        let seed = 12037;
        const random = () => {
            seed = (seed * 16807) % 2147483647;
            return seed / 2147483647;
        };

        let placed = 0;
        for (let sample = 0; sample < particleCount * 4 && placed < particleCount; sample++) {
            const u = random();
            const angle = tau * u;
            const signed = 2 * random() - 1;
            const height = random() < 0.44
                ? signed
                : Math.sign(signed) * Math.pow(Math.abs(signed), 0.56);
            const cloud = 0.5
                + 0.25 * Math.sin(3 * angle + 8 * height)
                + 0.16 * Math.sin(7 * angle - 11 * height)
                + 0.09 * Math.cos(15 * angle + 19 * height);
            if (random() > 0.14 + cloud * 0.84) continue;

            const scatter = random() < 0.14 ? 0.48 : 0.18;
            const radialOffset = (random() + random() - 0.96) * scatter;
            const radius = Math.max(0.16, radiusAt(height) + radialOffset);
            const x = radius * Math.cos(angle);
            const y = center + height * halfHeight + (random() - 0.5) * scatter * 0.45;
            const z = radius * Math.sin(angle);

            const p3 = placed * 3;
            posArr[p3] = x;
            posArr[p3 + 1] = y;
            posArr[p3 + 2] = z;

            // Pack (angle, height, radialOffset) in normal for live vertex-shader vortex flow
            paramArr[p3] = angle;
            paramArr[p3 + 1] = height;
            paramArr[p3 + 2] = radialOffset;

            const p2 = placed * 2;
            uvArr[p2] = cloud;
            uvArr[p2 + 1] = random(); // palette seed

            const p4 = placed * 4;
            // (sizeBias, spinSpeed, phase, satBias)
            randArr[p4] = 0.52 + Math.pow(random(), 2.0) * 1.48;
            randArr[p4 + 1] = 0.10 + random() * 0.22;
            randArr[p4 + 2] = random();
            randArr[p4 + 3] = random();
            placed++;
        }

        const geometry = new Geometry();
        geometry.addAttribute("position", new GeometryAttribute(posArr.subarray(0, placed * 3), 3));
        geometry.addAttribute("normal", new GeometryAttribute(paramArr.subarray(0, placed * 3), 3));
        geometry.addAttribute("uv", new GeometryAttribute(uvArr.subarray(0, placed * 2), 2));
        geometry.addAttribute("aRandom", new GeometryAttribute(randArr.subarray(0, placed * 4), 4));
        return geometry;
    }

    const geometry = new Geometry();
    geometry.addAttribute("position", new GeometryAttribute(new Float32Array(positions), 3));
    geometry.addAttribute("normal", new GeometryAttribute(new Float32Array(normals), 3));
    geometry.addAttribute("uv", new GeometryAttribute(new Float32Array(uv), 2));
    geometry.setIndex(new Uint16Array(indices));
    return geometry;
};

/* Delicate open-ended translucent inner plasma veil layered behind the opaque bokeh field. */
window.museumWormholeVeil = function () {
    const positions = [];
    const normals = [];
    const uv = [];
    const indices = [];
    const tau = 2 * Math.PI;
    const rows = 44;
    const segments = 48;
    const halfHeight = 2.40;
    const waist = 0.49;
    const mouth = 1.54;
    const center = -3.16;
    const flarePower = 3.55;
    const radiusAt = height => waist + (mouth - waist) * Math.pow(Math.abs(height), flarePower);

    for (let row = 0; row <= rows; row++) {
        const v = row / rows;
        const height = v * 2 - 1;
        const distance = Math.abs(height);
        const radius = radiusAt(height);
        const slope = (mouth - waist) * flarePower
            * Math.pow(Math.max(distance, 0.0001), flarePower - 1) * Math.sign(height) / halfHeight;
        const normalLength = Math.hypot(1, slope);
        const y = center + height * halfHeight;

        for (let segment = 0; segment <= segments; segment++) {
            const u = segment / segments;
            const angle = tau * u;
            const cos = Math.cos(angle);
            const sin = Math.sin(angle);
            positions.push(radius * cos, y, radius * sin);
            normals.push(cos / normalLength, -slope / normalLength, sin / normalLength);
            uv.push(u, v);

            if (row === rows || segment === segments) continue;
            const a = row * (segments + 1) + segment;
            const b = a + segments + 1;
            indices.push(a, b, a + 1, a + 1, b, b + 1);
        }
    }

    const geometry = new Geometry();
    geometry.addAttribute("position", new GeometryAttribute(new Float32Array(positions), 3));
    geometry.addAttribute("normal", new GeometryAttribute(new Float32Array(normals), 3));
    geometry.addAttribute("uv", new GeometryAttribute(new Float32Array(uv), 2));
    geometry.setIndex(new Uint16Array(indices));
    return geometry;
};
