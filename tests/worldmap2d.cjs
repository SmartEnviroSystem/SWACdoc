// Run with Node.js, Playwright and Edge. Serve sibling /SWAC and /SWACdoc directories.
const { chromium } = require('playwright');
const assert = require('node:assert/strict');
const root = new URL('/SWACdoc/sites/visualisation/', process.argv[2] || 'http://localhost:8080');

async function main() {
    const browser = await chromium.launch({channel: 'msedge'});
    const context = await browser.newContext({
        geolocation: {latitude: 52.02, longitude: 8.53},
        permissions: ['geolocation']
    });
    async function check(id) {
        const page = await context.newPage();
        const errors = [];
        const requests = [];
        const wait = (fn, arg) => page.waitForFunction(fn, arg, {timeout: 45000});
        const map = fn => page.evaluate(fn);
        page.on('pageerror', e => errors.push(e.message));
        page.on('request', r => requests.push(r.url()));
        page.on('response', r => {
            if (r.url().startsWith(root.origin + '/') && r.status() >= 400)
                errors.push(r.status() + ' ' + r.url());
        });
        try {
            const file = id === 'description' ? 'datadescription/example6.html'
                : 'worldmap2d/' + (id === 10 ? 'index' : 'example' + id) + '.html';
            await page.goto(new URL(file, root).href, {waitUntil: 'domcontentloaded'});
            if (id === 'description') {
                await wait(() => document.querySelectorAll('#nested_values strong').length === 2);
                assert.deepEqual(await page.locator('#nested_values strong').allTextContents(), ['Positive', 'Negative']);
                assert.deepEqual(await page.locator('#nested_values strong').evaluateAll(nodes =>
                    nodes.map(node => getComputedStyle(node).color)), ['rgb(21, 115, 71)', 'rgb(180, 35, 24)']);
            } else if (id === 10) {
                const links = await page.locator('a[href*="modelurl="]').evaluateAll(list => list.map(a => a.href));
                assert.equal(links.length, 2);
                for (const link of links) {
                    await page.goto(link, {waitUntil: 'domcontentloaded'});
                    await wait(() => document.querySelectorAll('path.leaflet-interactive').length > 1
                        && document.querySelector('.swac_worldmap2d').swac_comp.viewer.getZoom() < 12);
                }
            } else {
                await wait(() => document.querySelector('.swac_worldmap2d .leaflet-map-pane'));
                const models = count => wait(n => document.querySelector('.swac_worldmap2d').swac_comp.models.length === n, count);
                if (id === 3) {
                    await page.locator('.swac_geolocation_oncelocate').first().click();
                    await wait(() => document.querySelector('.swac_worldmap2d').swac_comp.userLocationMarker?.getElement()?.naturalWidth > 0);
                    const lat = await map(() => document.querySelector('.swac_worldmap2d').swac_comp.userLocationMarker.getLatLng().lat);
                    assert.equal(lat, 52.02);
                } else if (id === 9) {
                    await models(2);
                    await map(() => document.querySelector('.swac_worldmap2d').swac_comp.viewer.zoomOut());
                    await page.waitForTimeout(1000);
                    assert.equal(requests.filter(u => u.endsWith('/hausumringe.geojson')).length, 1);
                    assert.equal(await page.locator('.leaflet-control-layers-overlays label').filter({hasText:'Hausumringe'}).count(), 1);
                } else if (id === 11) {
                    const paths = await page.locator('fieldset li code').allTextContents();
                    assert.equal(paths.length, 4);
                    for (const [index, path] of paths.entries()) {
                        await page.evaluate(url => {
                            const panel = document.querySelector('.swac_worldmap2d_addmodel');
                            panel.querySelector('input').value = url;
                            panel.querySelector('button').click();
                        }, path);
                        if (path.endsWith('.zip'))
                            await page.locator('.swac_worldmap2d_typeselect').selectOption('shapefile');
                        await models(index + 1);
                        await wait(([lat, lng, zoom]) => {
                            const viewer = document.querySelector('.swac_worldmap2d').swac_comp.viewer;
                            const center = viewer.getCenter();
                            return Math.abs(center.lat - lat) < 0.3 && Math.abs(center.lng - lng) < 0.3
                                && viewer.getZoom() === zoom;
                        }, [[52.02, 8.52, 11], [42.07, -71.72, 8], [-32.94, 147.79, 6], [52, 8.43, 9]][index]);
                        await page.waitForTimeout(600);
                    }
                } else if (id === 12) {
                    for (const action of ['add', 'rem', 'add']) {
                        await page.locator('.worldmap2d_example12_' + action).click();
                        await models(action === 'rem' ? 0 : 1);
                    }
                    await wait(() => document.querySelector('.swac_worldmap2d').swac_comp.viewer.getZoom() < 10);
                } else if (id === 24) {
                    await models(5);
                    const result = await map(() => {
                        const m = document.querySelector('.swac_worldmap2d').swac_comp;
                        const plugin = m.getPlugin('Interpolator').swac_comp;
                        const point = m.models[0].data.features.find(f => f.geometry.type === 'Point');
                        const values = plugin.idw(...point.geometry.coordinates, [point], 2);
                        m.viewer.fire('click', {latlng: L.latLng(52.29,8.86)});
                        return [values.temp, point.properties.temp];
                    });
                    assert.equal(result[0], result[1]);
                    await page.locator('.worldmap2d_interpolator_modal').waitFor({state:'visible'});
                    const values = await page.locator('.worldmap2d_repeatedForValue .worldmap2d_val').allTextContents();
                    assert.equal(values.length, 2);
                    assert.ok(values.every(x => Number.isFinite(Number(x))));
                } else if (id === 26 || id === 32) {
                    await wait(() => document.querySelectorAll('.leaflet-marker-icon[class*="marker_"]').length >= 4);
                    await wait(() => document.querySelector('.swac_worldmap2d').swac_comp.viewer.getZoom() >= 5);
                    assert.ok(!requests.some(u => u.includes('openweathermap.org')));
                    if (id === 32)
                        await wait(() => document.querySelector('.marker_Bielefeld').style.transform.includes('rotateZ(230deg)'));
                    await page.locator('.marker_Bielefeld svg path').first().click({force:true});
                    await page.locator('.leaflet-popup-content').filter({hasText:'Temperature'}).waitFor();
                } else if (id === 6) {
                    await models(1);
                    const checkBoundary = async () => {
                        await page.locator('#worldmap2d_example6 path.leaflet-interactive').first().waitFor();
                        await wait(() => {
                            const {viewer, models} = document.querySelector('#worldmap2d_example6').swac_comp;
                            const group = models[0]?.featuregroup;
                            const bounds = group?.getBounds();
                            if (!bounds?.isValid() || !viewer.hasLayer(group))
                                return false;
                            const size = viewer.getSize();
                            const nw = viewer.latLngToContainerPoint(bounds.getNorthWest());
                            const se = viewer.latLngToContainerPoint(bounds.getSouthEast());
                            return size.x > 0 && size.y > 0 && viewer.getBounds().contains(bounds)
                                && viewer.getZoom() === viewer.getBoundsZoom(bounds)
                                && Math.abs(nw.x + se.x - size.x) <= 2
                                && Math.abs(nw.y + se.y - size.y) <= 2;
                        });
                    };
                    await checkBoundary();
                    // Load the layer before its map is visible, then reveal it without a window resize.
                    await page.addInitScript(() => document.addEventListener('DOMContentLoaded', () => {
                        document.querySelector('#worldmap2d_example6').style.setProperty('display', 'none', 'important');
                    }));
                    await page.reload({waitUntil: 'domcontentloaded'});
                    await wait(() => document.querySelector('#worldmap2d_example6')?.swac_comp?.models?.[0]?.featuregroup);
                    await map(() => {
                        const container = document.querySelector('#worldmap2d_example6');
                        if (container.clientWidth !== 0)
                            throw new Error('Expected the map to start hidden');
                        container.style.removeProperty('display');
                    });
                    await checkBoundary();
                }
            }
            assert.deepEqual(errors, []);
            console.log('PASS',id);
        } catch (e) {
            process.exitCode = 1;
            console.error('FAIL',id,e.message,errors);
        } finally {
            await page.close();
        }
    }
    try {
        for (const batch of [[3,6,9],[10,11,12],[24,26,32,'description']])
            await Promise.all(batch.map(check));
    } finally {
        await browser.close();
    }
}
main().catch(e => { console.error(e); process.exitCode = 1; });
