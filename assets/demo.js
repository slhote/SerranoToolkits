// Page shell, interior pages and controls shared by the concept demos.
// Each concept supplies its own home page and chooses how its toolkits and mobile waivers work.
const SerranoDemo = (() => {
    const data = SerranoData
    const images = new URL('../media/imgs/concepts/', document.currentScript.src).href
    const $ = (selector, root = document) => root.querySelector(selector)
    const $$ = (selector, root = document) => [...root.querySelectorAll(selector)]
    const reduced = () => matchMedia('(prefers-reduced-motion: reduce)').matches
    let config, page, cleanup = [], intent = 0, inquiry = '', followedLink = false
    const scrollPositions = new Map()

    const photo = (name, alt = '', cls = '') => `<img class="${cls}" alt="${alt}" src="${images}${name}.jpg">`
    const link = (id, label = data.pages[id], cls = '') => `<a href="#${id}" class="${cls}" ${page === id ? 'aria-current="page"' : ''}>${label}</a>`
    const button = (id, label) => link(id, label, 'btn')
    const request = (label, topic, message) => `<a class="btn" href="#contact" data-intent="${topic}" data-message="${message}">${label}</a>`
    const federal = (state, label = 'Open CMS record') => `<a class="more" href="https://www.medicaid.gov/medicaid/section-1115-demo/demonstration-and-waiver-list/${state.record}" target="_blank" rel="noopener">${label}</a>`
    const intro = (label, title, copy = '') => `<div class="intro"><div class="tag">${label}</div><h1>${title}</h1>${copy ? `<p>${copy}</p>` : ''}</div>`
    const date = value => new Date(value + '-15').toLocaleDateString('en-US', { month: 'short', year: 'numeric' })
    const topics = [...new Set(data.toolkits.map(kit => kit.topic))]
    const press = (buttons, active) => buttons.forEach(item => item.setAttribute('aria-pressed', item === active))
    const logo = '<svg viewBox="0 0 48 48" fill="none" stroke-width="5" aria-hidden="true"><path stroke="currentColor" d="M3 34 18 9l8 14 5-8 14 23H12l7-12"/></svg>'

    /* ---------- Header and footer ---------- */

    function renderHeader() {
        const links = Object.keys(data.pages).filter(id => id !== 'contact').map(id => link(id)).join('')
        const action = config.headerAction ? button(config.headerAction.page, config.headerAction.label) : ''
        $('header').innerHTML = `${link('home', `${logo}<div>Serrano<small>TOOLKITS</small></div>`, 'brand')}
            <button class="menu" type="button" aria-expanded="false" aria-controls="primary-navigation"><span>Menu</span><i aria-hidden="true"></i></button>
            <nav id="primary-navigation" aria-label="Primary">${links}</nav>${action}`
        const menu = $('.menu'), nav = $('#primary-navigation')
        const open = value => {
            nav.classList.toggle('open', value)
            menu.setAttribute('aria-expanded', value)
            $('span', menu).textContent = value ? 'Close' : 'Menu'
        }
        menu.onclick = () => open(!nav.classList.contains('open'))
        nav.onclick = event => { if (event.target.closest('a')) open(false) }
        $('header').onkeydown = event => {
            if (event.key === 'Escape' && nav.classList.contains('open')) { open(false); menu.focus() }
        }
    }

    function renderFooter() {
        $('footer').innerHTML = `${link('home', `${logo}<div>Serrano<small>TOOLKITS</small></div>`, 'brand')}
            ${link('contact', 'Contact', 'footer-contact')}<a href="mailto:${data.email}">${data.email}</a>
            <a href="tel:+15104146681">${data.phone}</a><small>© 2027 Serrano Advisors LLC</small>
            <small class="sample-note">Concept demo. Articles, webinar topics and dashboard figures are samples.</small>`
    }

    const headings = {
        home: 'What’s next for your county?',
        toolkits: 'Need help putting a toolkit to work?',
        waivers: 'Have a question about reentry waivers?',
        technology: 'Want to discuss reporting for your program?',
        webinars: 'Planning training for your team?',
        about: 'Want to discuss your reentry program?',
        feature: 'Need help planning a handoff?',
        contact: 'Prefer to email us directly?'
    }
    const contactBand = () => `<section class="stripe contact-band"><h2>${headings[page]}</h2>${page === 'contact'
        ? `<a class="btn" href="mailto:${data.email}">Contact Serrano</a>` : button('contact', 'Contact Serrano')}</section>`

    /* ---------- Toolkit preview ---------- */

    function previewToolkit(id) {
        const kit = data.toolkits[id]
        const dialog = document.createElement('dialog')
        dialog.className = 'preview'
        dialog.setAttribute('aria-labelledby', 'preview-title')
        dialog.innerHTML = `<div class="preview-cover" aria-hidden="true">${logo}<b>${kit.title}</b><i></i><i></i><i></i></div>
            <div><div class="tag">${kit.topic}</div><h2 id="preview-title">${kit.title}</h2><p>${kit.text}</p>
            <dl><div><dt>Format</dt><dd>${kit.format}</dd></div><div><dt>Updated</dt><dd>${date(kit.updated)}</dd></div></dl>
            <p class="preview-note">On the finished site, visitors can view or download the file from here.</p>
            <button class="btn" type="button">Close preview</button></div>`
        document.body.append(dialog)
        dialog.onclose = () => dialog.remove()
        dialog.onclick = event => { if (event.target === dialog || event.target.closest('.btn')) dialog.close() }
        dialog.showModal()
    }
    const open = (kit, label = 'Preview') => `<button class="more" type="button" data-kit="${kit.id}" aria-label="${label} ${kit.title}">${label}</button>`

    /* ---------- Toolkits: three approaches ---------- */

    const toolkits = {
        // Tide: the whole library, six at a time, with a count on every topic.
        cards: {
            html: () => `<section class="shelf">${intro('Resource library', 'CalAIM toolkits', `${data.toolkits.length} guides and templates for your next implementation meeting.`)}
                <div class="filters"><input type="search" placeholder="Search guides and templates" aria-label="Search toolkits">
                <div class="choices">${['All', ...topics].map((topic, i) => `<button type="button" aria-pressed="${!i}" data-topic="${topic}">${topic} <sup>${i ? data.toolkits.filter(kit => kit.topic === topic).length : data.toolkits.length}</sup></button>`).join('')}</div></div>
                <div class="documents">${data.toolkits.map(kit => `<article><div class="book" aria-hidden="true">${String(kit.id + 1).padStart(2, '0')}</div><div><small>${kit.topic}</small><h3>${kit.title}</h3><p>${kit.text}</p></div><div class="files"><span>${kit.format} · ${date(kit.updated)}</span>${open(kit)}</div></article>`).join('')}</div>
                <div class="show-more"><p role="status"></p><button class="btn" type="button">Show all toolkits</button></div></section>`,
            mount() {
                const cards = $$('.documents article'), input = $('.filters input'), choices = $$('.choices button')
                let topic = 'All', all = false
                const refresh = () => {
                    const query = input.value.trim().toLowerCase()
                    const matches = data.toolkits.filter(kit => (topic === 'All' || kit.topic === topic) && `${kit.title} ${kit.text} ${kit.topic}`.toLowerCase().includes(query))
                    const limited = !all && !query && topic === 'All'
                    const shown = limited ? matches.slice(0, 6) : matches
                    cards.forEach((card, id) => card.hidden = !shown.some(kit => kit.id === id))
                    $('.show-more p').textContent = matches.length ? `Showing ${shown.length} of ${matches.length}` : 'No matches. Try another search or topic.'
                    $('.show-more .btn').hidden = !limited
                }
                input.oninput = refresh
                choices.forEach(item => item.onclick = () => { topic = item.dataset.topic; press(choices, item); refresh() })
                $('.show-more .btn').onclick = () => { all = true; refresh(); $('button', cards[6]).focus() }
                refresh()
            }
        },
        // Marigold: start from the job at hand, then see the set of guides that helps.
        guided: {
            html: () => `<section class="shelf">${intro('Resource library', 'What are you working on?', 'Pick a task and we’ll show you the toolkits that go with it.')}
                <div class="tasks">${toolkits.guided.tasks.map(([topic, title], i) => `<button type="button" aria-pressed="${!i}" data-topic="${topic}"><strong>${title}</strong><span>${data.toolkits.filter(kit => kit.topic === topic).length} toolkits</span></button>`).join('')}</div>
                <div class="collection" aria-live="polite"></div></section>`,
            tasks: [
                ['Readiness', 'Get a facility ready', 'Work through these in order, from the first checklist to the finished assessment.', 'arch'],
                ['Partners', 'Agree on who does what', 'Bring these to the table with probation, health plans and providers.', 'partners'],
                ['Reentry', 'Plan care after release', 'Start here if you are new to the Justice Involved program.', 'street'],
                ['Billing', 'Bill and forecast revenue', 'Follow a service through to a claim, then estimate reimbursements.', 'ops'],
                ['Policy', 'Keep up with policy', 'See what is changing and how it affects your program.', 'cap']
            ],
            mount() {
                const buttons = $$('.tasks button')
                const show = item => {
                    press(buttons, item)
                    const [topic, title, text, image] = toolkits.guided.tasks.find(task => task[0] === item.dataset.topic)
                    $('.collection').innerHTML = `<figure>${photo(image)}<figcaption><h2>${title}</h2><p>${text}</p></figcaption></figure>
                        <ol>${data.toolkits.filter(kit => kit.topic === topic).map(kit => `<li><div><h3>${kit.title}</h3><p>${kit.text}</p><small>${kit.format} · Updated ${date(kit.updated)}</small></div>${open(kit)}</li>`).join('')}</ol>`
                }
                buttons.forEach(item => item.onclick = () => show(item))
                show(buttons[0])
            }
        },
        // Enterprise: a sortable index beside a live preview.
        table: {
            html: () => `<section class="shelf">${intro('Resource library', 'CalAIM toolkits', 'Every guide, template and forecasting tool in one index.')}
                <div class="index-panel"><div class="index-main"><div class="index-tools"><input type="search" placeholder="Search ${data.toolkits.length} toolkits" aria-label="Search toolkits">
                <select aria-label="Topic"><option value="">All topics</option>${topics.map(topic => `<option>${topic}</option>`).join('')}</select>
                <select aria-label="Format"><option value="">All formats</option>${[...new Set(data.toolkits.map(kit => kit.format))].map(format => `<option>${format}</option>`).join('')}</select></div>
                <table><thead><tr>${[['title', 'Toolkit'], ['topic', 'Topic'], ['format', 'Format'], ['updated', 'Updated']].map(([key, label]) => `<th scope="col"><button type="button" data-sort="${key}">${label}</button></th>`).join('')}</tr></thead><tbody></tbody></table>
                <p role="status"></p></div><div class="index-detail" aria-live="polite"></div></div></section>`,
            mount() {
                const input = $('.index-tools input'), [topic, format] = $$('.index-tools select'), body = $('.index-main tbody')
                let sort = 'updated', direction = -1, selected = 4
                const detail = () => {
                    const kit = data.toolkits[selected]
                    $('.index-detail').innerHTML = `<div class="preview-cover" aria-hidden="true">${logo}<b>${kit.title}</b><i></i><i></i><i></i></div>
                        <h2>${kit.title}</h2><p>${kit.text}</p><dl><div><dt>Format</dt><dd>${kit.format}</dd></div><div><dt>Updated</dt><dd>${date(kit.updated)}</dd></div></dl>
                        <button class="btn" type="button" data-kit="${kit.id}">Open toolkit</button>`
                }
                const refresh = () => {
                    const query = input.value.trim().toLowerCase()
                    const rows = data.toolkits.filter(kit => (!topic.value || kit.topic === topic.value) && (!format.value || kit.format === format.value) && `${kit.title} ${kit.text}`.toLowerCase().includes(query))
                        .sort((a, b) => a[sort].localeCompare(b[sort]) * direction || a.title.localeCompare(b.title))
                    body.innerHTML = rows.map(kit => `<tr ${kit.id === selected ? 'aria-selected="true"' : ''} data-row="${kit.id}"><td><button type="button">${kit.title}</button></td><td><span class="pill" data-topic="${kit.topic}">${kit.topic}</span></td><td>${kit.format}</td><td>${date(kit.updated)}</td></tr>`).join('')
                    $('.index-main [role=status]').textContent = rows.length ? `${rows.length} of ${data.toolkits.length} toolkits` : 'No matches. Try another search or filter.'
                    $$('th').forEach(cell => cell.setAttribute('aria-sort', $('button', cell).dataset.sort === sort ? (direction > 0 ? 'ascending' : 'descending') : 'none'))
                }
                input.oninput = topic.onchange = format.onchange = refresh
                $$('th button').forEach(item => item.onclick = () => { direction = sort === item.dataset.sort ? -direction : 1; sort = item.dataset.sort; refresh() })
                body.onclick = event => {
                    const row = event.target.closest('tr')
                    if (!row) return
                    selected = Number(row.dataset.row)
                    refresh(); detail()
                    $(`[data-row="${selected}"] button`).focus({ preventScroll: true })
                    // The side preview is hidden on phones, so open the dialog there.
                    if (!$('.index-detail').offsetParent) previewToolkit(selected)
                }
                refresh(); detail()
            }
        }
    }

    /* ---------- Waivers ---------- */

    const status = state => `<span class="status ${state.status.toLowerCase()}">${state.status}</span>`
    const record = state => state ? `<div class="tag">${state.code} / Medicaid</div><h2>${state.name}</h2>${status(state)}<p>${state.program}</p>${federal(state)}`
        : '<p>No matching state in this directory. Try another name or abbreviation.</p>'
    const tiles = () => `<div class="tiles">${data.tileRows.flatMap(row => row.split(' ')).map(code => {
        const state = data.states.find(item => item.code === code)
        return state ? `<button type="button" class="${state.status.toLowerCase()}" data-state="${code}" aria-label="${state.name}, ${state.status}">${code}</button>` : `<span aria-hidden="true">${code === '--' ? '' : code}</span>`
    }).join('')}</div>`
    const legend = '<div class="legend"><span class="approved">Approved</span><span class="pending">Pending</span><span class="withdrawn">Withdrawn</span></div>'
    const checked = '<small class="checked">Status from Medicaid.gov, checked January 1, 2027.</small>'

    const mobileWaivers = {
        // Tide: a searchable list that opens in place.
        list: {
            html: () => `<label>Find a state<input type="search" placeholder="Name or abbreviation"></label>
                <div class="state-list">${data.states.map(state => `<details name="state" data-name="${state.name.toLowerCase()}" data-code="${state.code.toLowerCase()}"><summary><b>${state.code}</b>${state.name}${status(state)}</summary><div><p>${state.program}</p>${federal(state)}</div></details>`).join('')}</div><p role="status"></p>`,
            mount(root) {
                $('input', root).oninput = event => {
                    const query = event.target.value.trim().toLowerCase()
                    const rows = $$('details', root)
                    const exact = rows.some(row => row.dataset.code === query)
                    rows.forEach(row => row.hidden = exact ? row.dataset.code !== query : !row.dataset.name.includes(query))
                    $('[role=status]', root).textContent = rows.every(row => row.hidden) ? 'No matching state in this directory.' : ''
                }
            }
        },
        // Marigold: choose a region, then a large state tile.
        regions: {
            html: () => `<div class="choices">${['West', 'Midwest', 'South', 'Northeast'].map((region, i) => `<button type="button" aria-pressed="${!i}" data-region="${region}">${region} <sup>${data.states.filter(state => state.region === region).length}</sup></button>`).join('')}</div>
                <div class="region-tiles"></div><div class="record" aria-live="polite"></div>`,
            mount(root) {
                const regions = $$('[data-region]', root)
                const showState = item => {
                    press($$('.region-tiles button', root), item)
                    $('.record', root).innerHTML = record(data.states.find(state => state.code === item.dataset.state))
                }
                const showRegion = item => {
                    press(regions, item)
                    $('.region-tiles', root).innerHTML = data.states.filter(state => state.region === item.dataset.region).map(state => `<button type="button" class="${state.status.toLowerCase()}" data-state="${state.code}"><b>${state.code}</b>${state.name}</button>`).join('')
                    $$('.region-tiles button', root).forEach(tile => tile.onclick = () => showState(tile))
                    showState($('[data-state="CA"]', root) || $('.region-tiles button', root))
                }
                regions.forEach(item => item.onclick = () => showRegion(item))
                showRegion(regions[0])
            }
        },
        // Enterprise: keep the map, enlarged so it can be swiped.
        pan: {
            html: () => `<label>Jump to a state<select>${data.states.map(state => `<option value="${state.code}">${state.name}</option>`).join('')}</select></label>
                <div class="pan-map" tabindex="0" role="group" aria-label="State map, scrolls sideways">${tiles()}</div><p class="pan-hint">Swipe the map to see more states</p>${legend}<div class="record" aria-live="polite"></div>`,
            mount(root) {
                const select = $('select', root), map = $('.pan-map', root), buttons = $$('.tiles button', root)
                const show = (code, move) => {
                    const tile = buttons.find(item => item.dataset.state === code)
                    press(buttons, tile)
                    select.value = code
                    $('.record', root).innerHTML = record(data.states.find(state => state.code === code))
                    if (move) map.scrollTo({ left: tile.offsetLeft - map.clientWidth / 2 + tile.clientWidth / 2, behavior: reduced() ? 'instant' : 'smooth' })
                }
                buttons.forEach(tile => tile.onclick = () => show(tile.dataset.state))
                select.onchange = () => show(select.value, true)
                show('CA')
            }
        }
    }

    const waivers = {
        html: () => `<section class="atlas">${intro('Reentry waivers', 'Section 1115 by state', 'Explore Medicaid demonstrations state by state. Open the federal record for dates, scope and current status.')}
            <div class="map">${tiles()}${legend}</div>
            <div class="lookup"><label>Find a state<input type="search" aria-label="Find a state" placeholder="Name or abbreviation"></label><select aria-label="State directory"></select><div class="record" aria-live="polite"></div></div>
            <div class="mobile-waivers waivers-${config.mobileWaivers}">${mobileWaivers[config.mobileWaivers].html()}</div>
            <div class="sources">${checked}</div></section>`,
        mount() {
            const input = $('.lookup input'), select = $('.lookup select'), buttons = $$('.map button')
            const show = code => {
                $('.lookup .record').innerHTML = record(data.states.find(state => state.code === code))
                buttons.forEach(tile => tile.setAttribute('aria-pressed', tile.dataset.state === code))
                if (code) select.value = code
            }
            const filter = code => {
                const query = input.value.trim().toLowerCase()
                const exact = data.states.filter(state => state.code.toLowerCase() === query)
                const matches = exact.length ? exact : data.states.filter(state => state.name.toLowerCase().includes(query))
                select.innerHTML = matches.map(state => `<option value="${state.code}">${state.name}</option>`).join('')
                select.disabled = !matches.length
                show(code ?? matches[0]?.code)
            }
            input.oninput = () => filter()
            select.onchange = () => show(select.value)
            buttons.forEach(tile => tile.onclick = () => { input.value = ''; filter(tile.dataset.state) })
            filter('CA')
            mobileWaivers[config.mobileWaivers].mount($('.mobile-waivers'))
        }
    }

    /* ---------- Other interior pages ---------- */

    const bars = flow => `<div class="chart"><div class="tag">Illustrative data</div><strong>${flow.values.reduce((a, b) => a + b)}</strong> ${flow.label.toLowerCase()}<div class="bars">${flow.values.map((value, i) => `<div><b>${value}</b><i style="height:${value * 1.7}px"></i>${data.months[i]}</div>`).join('')}</div></div>`
    const technology = {
        html: () => `<section class="lab">${intro('Smart technology', 'Inside SerranoAI', 'Explore how a county team could use AI tools and Microsoft Power BI to review its reentry program.')}<div class="switches choices">${data.workflows.map((flow, i) => `<button type="button" aria-pressed="${!i}">${flow.name}</button>`).join('')}</div><div class="demo" aria-live="polite"></div></section>`,
        mount() {
            const buttons = $$('.switches button')
            const show = i => {
                const flow = data.workflows[i]
                press(buttons, buttons[i])
                $('.demo').innerHTML = `<div class="explain"><h2>${flow.question}</h2><p>${flow.text}</p>${request('Request a demo', 2, `I would like to see a demonstration of ${flow.name.toLowerCase()}.`)}<p>${link(flow.page, flow.link, 'more')}</p></div>${bars(flow)}`
            }
            buttons.forEach((item, i) => item.onclick = () => show(i))
            show(0)
        }
    }

    const wave = `<div class="sound" aria-hidden="true"><svg viewBox="0 0 480 86">${Array.from({ length: 80 }, (_, i) => {
        const height = 3 + 34 * Math.abs(Math.sin(i * .21) * Math.cos(i * .73))
        return `<path d="M${i * 6 + 3} ${43 - height}v${2 * height}" stroke="currentColor" stroke-width="3" stroke-linecap="round"/>`
    }).join('')}</svg></div>`
    const webinars = {
        html: () => `<section class="sessions">${intro('Webinars', 'Reentry in practice', 'Short, practical sessions for county teams and their partners. Dates haven’t been announced yet.')}
            <div class="program">${data.webinars.map(([name, audience], i) => `<button type="button" aria-pressed="${!i}"><span>0${i + 1}</span><strong>${name}</strong><small>${audience}</small></button>`).join('')}</div><div class="session" aria-live="polite"></div></section>`,
        mount() {
            const buttons = $$('.program button')
            const show = i => {
                const [title, , text, steps] = data.webinars[i]
                press(buttons, buttons[i])
                $('.session').innerHTML = `${wave}<div class="agenda"><div class="tag">Sample session 0${i + 1}</div><h2>${title}</h2><p>${text}</p><ol>${steps.map(step => `<li>${step}</li>`).join('')}</ol>${request('Request webinar updates', 1, `Please send me the next available dates for &quot;${title}&quot;.`)}</div>`
            }
            buttons.forEach((item, i) => item.onclick = () => show(i))
            show(0)
        }
    }

    const about = {
        html: () => `<section class="profile">${intro('About Serrano Toolkits', 'Meet Scott Coffin.', 'A former health plan CEO helping counties build reentry programs across California.')}
            <figure><div class="portrait">${photo('scott', 'Scott Coffin')}</div><figcaption>Scott Coffin / Founder</figcaption></figure>
            <div class="story"><p>After more than eight years leading Alameda Alliance for Health, Scott founded Serrano Advisors in 2023. He brings 28 years of experience in Medicare and Medicaid finance and administration.</p>
            <p>Today he works with sheriffs, probation departments, behavioral health teams and health plans to coordinate care across the transition out of custody.</p>${link('toolkits', 'See the toolkits', 'more')}</div></section>
            <section class="partners"><h2>Who we work with</h2><div>${[['County agencies', 'Agree on responsibilities and prepare facilities for pre-release services.'], ['Health plans', 'Connect care managers and community providers before a member leaves custody.'], ['Behavioral health teams', 'Plan referrals and track whether people reach their next appointment.']].map(([title, text]) => `<details><summary>${title}</summary><p>${text}</p></details>`).join('')}</div></section>`
    }

    const contact = {
        html: () => `<section class="reach">${intro('Contact', 'Talk to Serrano.', 'Request a conversation or send a question. For a call, include your preferred time and time zone.')}<address><strong>Scott Coffin</strong><a href="mailto:${data.email}">${data.email}</a><a href="tel:+15104146681">${data.phone}</a></address>
            <form><label>How can we help?<select name="topic"><option>Schedule a call</option><option>Webinar inquiry</option><option>Technology demo</option><option>General question</option></select></label><label>Name<input required name="person" autocomplete="name"></label><label>Work email<input required type="email" name="email" autocomplete="email"></label><label>Message<textarea name="message" required maxlength="900" placeholder="Please leave out personal health information."></textarea></label><button class="btn">Create email draft</button><small>Review and send in your email app.</small></form></section>`,
        mount() {
            $('form select').selectedIndex = intent
            $('form textarea').value = inquiry
            $('form').onsubmit = event => {
                event.preventDefault()
                const form = new FormData(event.target)
                location.href = `mailto:${data.email}?subject=${encodeURIComponent(form.get('topic'))}&body=${encodeURIComponent(`${form.get('message')}\n\n${form.get('person')}\n${form.get('email')}`)}`
            }
        }
    }

    const feature = {
        html: () => `<section class="article"><div class="tag">Justice Involved / Sample article</div><h1>Who takes the next call after release?</h1>${photo('street', 'Two people walking along a tree-lined California street')}
            <p>Imagine someone leaves custody on Friday with a referral to a community clinic. On Monday, the clinic learns the phone number on file no longer works. Who follows up?</p>
            <p>That question gives a county team a useful way to test its reentry plan. Walk through one referral with the facility, health plan and community provider. Ask each team what it would do next.</p>
            <h2>Before release</h2><p>Identify a contact at the receiving clinic. Ask how the person would like to be reached and what might make it hard to attend the appointment. A bus route or a different appointment time could change the plan.</p>
            <h2>At the handoff</h2><p>Agree on how the clinic will confirm it received the referral. Record who will check for that confirmation and when to follow up if it never arrives.</p>
            <h2>After the appointment</h2><p>Keep a referral sent and a visit completed as separate events in your reports. Review the gap together. If the visit didn’t happen, decide who will reach out and help reschedule.</p>
            <div class="actions">${button('toolkits', 'Explore the toolkits')}${link('home', 'Back to home', 'more')}</div></section>`
    }

    /* ---------- Home page parts used by more than one concept ---------- */

    function mountTabs(buttons, show) {
        buttons.forEach((item, i) => item.onclick = () => { press(buttons, item); show(i) })
        press(buttons, buttons[0])
        show(0)
    }

    function mountReveal(selector) {
        if (reduced()) return
        const observer = new IntersectionObserver(entries => entries.forEach(({ target, isIntersecting }) => {
            if (!isIntersecting) return
            target.classList.add('arrived')
            observer.unobserve(target)
            $$('[data-number]', target).forEach(item => {
                const start = performance.now()
                const tick = now => {
                    const progress = Math.max(0, Math.min(1, (now - start) / 950))
                    item.textContent = Math.round(item.dataset.number * (1 - (1 - progress) ** 3))
                    if (progress < 1) requestAnimationFrame(tick)
                }
                requestAnimationFrame(tick)
            })
        }), { threshold: .09 })
        $$(selector).forEach(item => observer.observe(item))
        cleanup.push(() => observer.disconnect())
    }

    // Slides: { image, kicker, title, text, action, page, label }. A page that starts with "." scrolls to that section.
    const deck = (slides, autoplay) => `<section class="showcase" aria-roledescription="carousel" aria-label="Serrano Toolkits services"><div class="frames">${slides.map((slide, i) => `<div class="frame" data-pos="${i}">${photo(slide.image)}</div>`).join('')}</div><div class="caption"></div><div class="railNew">${autoplay ? `<div class="tracks">${slides.map((slide, i) => `<button type="button" data-slide="${i}"><span>0${i + 1}</span> ${slide.label}<i></i></button>`).join('')}</div>` : '<span class="pageCount"></span>'}<div class="controls">${autoplay ? '<button type="button" class="play" aria-label="Pause slideshow">Ⅱ</button>' : ''}<button type="button" aria-label="Previous slide" data-dir="-1">←</button><button type="button" aria-label="Next slide" data-dir="1">→</button></div></div></section>`

    function mountDeck(slides, autoplay) {
        const hero = $('.showcase'), caption = $('.caption'), play = $('.play')
        let index = 0, running = autoplay && !reduced(), start = null
        const toggle = value => {
            running = value
            hero.classList.toggle('paused', !value)
            if (play) {
                play.textContent = value ? 'Ⅱ' : '▶'
                play.setAttribute('aria-label', value ? 'Pause slideshow' : 'Play slideshow')
            }
            caption.setAttribute('aria-live', value ? 'off' : 'polite')
        }
        const draw = (next, manual) => {
            if (manual) toggle(false)
            index = (next + slides.length) % slides.length
            const slide = slides[index], jump = slide.page.startsWith('.')
            hero.dataset.active = index
            $$('.frame', hero).forEach((frame, i) => frame.dataset.pos = (i - index + slides.length) % slides.length)
            caption.innerHTML = `<div class="copyNew"><div class="kicker">${slide.kicker}</div><h1>${slide.title}</h1><p>${slide.text}</p>${jump ? `<button type="button" class="btn">${slide.action}</button>` : button(slide.page, slide.action)}</div>`
            if (jump) $('.btn', caption).onclick = () => { toggle(false); scrollToSection(slide.page) }
            if (!autoplay) $('.pageCount').textContent = `0${index + 1} / 0${slides.length} · ${slide.label}`
            $$('[data-slide]', hero).forEach((item, i) => {
                item.setAttribute('aria-pressed', index === i)
                $('i', item).replaceWith(document.createElement('i'))
            })
        }
        toggle(running)
        draw(0)
        $$('[data-dir]', hero).forEach(item => item.onclick = () => draw(index + Number(item.dataset.dir), true))
        $$('[data-slide]', hero).forEach(item => item.onclick = () => draw(Number(item.dataset.slide), true))
        if (play) {
            play.onclick = () => toggle(!running)
            hero.addEventListener('animationend', event => { if (event.animationName === 'elapsed' && running) draw(index + 1) })
            const visible = new IntersectionObserver(([entry]) => hero.classList.toggle('outside', !entry.isIntersecting))
            visible.observe(hero)
            cleanup.push(() => visible.disconnect())
        }
        hero.onfocusin = event => { if (caption.contains(event.target)) toggle(false) }
        hero.onkeydown = event => {
            if (!['ArrowLeft', 'ArrowRight'].includes(event.key)) return
            event.preventDefault()
            draw(index + (event.key === 'ArrowLeft' ? -1 : 1), true)
        }
        hero.onpointerdown = event => { if (!event.target.closest('a,button')) { start = [event.clientX, event.clientY]; hero.setPointerCapture(event.pointerId) } }
        hero.onpointercancel = () => start = null
        hero.onpointerup = event => {
            if (!start) return
            const x = event.clientX - start[0], y = event.clientY - start[1]
            start = null
            if (Math.abs(x) > 45 && Math.abs(x) > Math.abs(y)) draw(index + (x < 0 ? 1 : -1), true)
        }
    }

    function scrollToSection(selector) {
        const section = $(selector)
        section.setAttribute('tabindex', '-1')
        section.focus({ preventScroll: true })
        section.scrollIntoView({ behavior: reduced() ? 'instant' : 'smooth' })
    }

    /* ---------- Routing ---------- */

    function render() {
        cleanup.forEach(stop => stop())
        cleanup = []
        $$('dialog.preview').forEach(dialog => dialog.close())
        const pages = { home: config.home, toolkits: toolkits[config.toolkits], waivers, technology: config.technology || technology, webinars, about, contact, feature }
        page = location.hash.slice(1)
        if (!Object.hasOwn(pages, page)) page = 'home'
        document.body.className = page === 'home' ? `${config.className} ${config.homeClass || 'home'}` : `${config.interior} ${config.className} ${page}${page === 'feature' ? '' : ' inside'}`
        document.title = `${config.name}: ${data.pages[page] || 'Field guide'} | Serrano Toolkits concept`
        renderHeader()
        $('main').innerHTML = pages[page].html() + contactBand()
        renderFooter()
        pages[page].mount?.()
    }

    function start(options) {
        config = options
        history.scrollRestoration = 'manual'
        document.addEventListener('click', event => {
            const kit = event.target.closest('[data-kit]')
            if (kit) return previewToolkit(Number(kit.dataset.kit))
            const target = event.target.closest('a[href^="#"]')
            if (!target) return
            followedLink = true
            scrollPositions.set(page, scrollY)
            intent = Number(target.dataset.intent ?? 0)
            inquiry = target.dataset.message || ''
            if (target.hash.slice(1) === page) window.scrollTo(0, 0)
        })
        window.onhashchange = () => {
            if (!followedLink) scrollPositions.set(page, scrollY)
            render()
            // Links open at the top. Back and Forward return to where you were.
            window.scrollTo({ top: followedLink ? 0 : scrollPositions.get(page) || 0, behavior: 'instant' })
            followedLink = false
        }
        render()
    }

    return { start, $, $$, photo, link, button, request, data, date, logo, status, deck, mountDeck, mountTabs, mountReveal, scrollToSection, press, bars, intro }
})()
