// Product visuals shared by the Enterprise concepts. Every figure is illustrative.
const Enterprise = (() => {
    const { $, $$, data, intro, request, link, mountTabs } = SerranoDemo
    const total = flow => flow.values.reduce((sum, value) => sum + value)

    // A smooth area chart with month labels.
    function area(values, id) {
        const width = 560, height = 190, top = 100
        const points = values.map((value, i) => [i * width / (values.length - 1), height - value / top * height])
        const line = points.reduce((path, [x, y], i) => {
            if (!i) return `M${x} ${y}`
            const [px, py] = points[i - 1], middle = (px + x) / 2
            return `${path}C${middle} ${py} ${middle} ${y} ${x} ${y}`
        }, '')
        return `<svg class="area" viewBox="0 -8 ${width} ${height + 34}" role="img" aria-label="Illustrative monthly values: ${values.map((value, i) => `${data.months[i]} ${value}`).join(', ')}">
            <defs><linearGradient id="${id}" x2="0" y2="1"><stop stop-color="#32c48c" stop-opacity=".42"/><stop offset="1" stop-color="#32c48c" stop-opacity="0"/></linearGradient></defs>
            ${[0, .33, .66, 1].map(step => `<path class="rule" d="M0 ${height * step}H${width}"/>`).join('')}
            <path d="${line}V${height}H0Z" fill="url(#${id})"/><path class="line" d="${line}"/>
            <circle cx="${points.at(-1)[0] - 1}" cy="${points.at(-1)[1]}" r="6"/>
            ${data.months.map((month, i) => `<text x="${i * width / 5}" y="${height + 22}" text-anchor="${i === 0 ? 'start' : i === 5 ? 'end' : 'middle'}">${month}</text>`).join('')}</svg>`
    }

    const referrals = [
        ['North County clinic', 'Confirmed', 'approved'],
        ['Eastside behavioral health', 'Call back today', 'pending'],
        ['Valley primary care', 'Confirmed', 'approved'],
        ['Harbor recovery center', 'Waiting on records', 'pending']
    ]
    const queue = (count = 4) => `<ul class="queue">${referrals.slice(0, count).map(([place, label, tone]) => `<li><span>${place}</span><em class="status ${tone}">${label}</em></li>`).join('')}</ul>`

    const dashboard = () => `<div class="console"><div class="console-bar"><strong>SerranoAI</strong><span>Illustrative data</span></div>
        <div class="console-tabs">${data.workflows.map(flow => `<button type="button"><small>${flow.label}</small><b>${total(flow)}</b></button>`).join('')}</div>
        <div class="console-body"><div class="console-chart" aria-live="polite"></div><div class="console-side"><h3>Recent referrals</h3>${queue()}</div></div></div>`

    function mountDashboard() {
        mountTabs($$('.console-tabs button'), i => $('.console-chart').innerHTML = `<h3>${data.workflows[i].label} by month</h3>${area(data.workflows[i].values, 'console-fill')}`)
    }

    // The Smart Technology page puts the same dashboard to work.
    const technology = {
        html: () => `<section class="lab">${intro('Smart technology', 'Inside SerranoAI', 'Explore how a county team could use AI tools and Microsoft Power BI to review its reentry program.')}${dashboard()}<div class="questions">${data.workflows.map(flow => `<article><h2>${flow.question}</h2><p>${flow.text}</p>${link(flow.page, flow.link, 'more')}</article>`).join('')}</div><div class="actions">${request('Request a demo', 2, 'I would like to see a demonstration of SerranoAI.')}</div></section>`,
        mount: mountDashboard
    }

    return { area, queue, dashboard, mountDashboard, technology, total }
})()
