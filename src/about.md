---
layout: layouts/base.njk
title: "Who we are · Shinfield Parish Independents"
description: "Who we are, who does the parish council's committee work, what sets independents apart, and why we're standing for Shinfield Parish Council in May 2027."
permalink: /about/
cta: vote
---
<div class="page-banner page-banner-high"><img src="/assets/img/places/shinfield-church.webp" alt="St Mary's Church in Shinfield from above, with its red brick tower and the village behind." width="1100" height="440"></div>
<section class="section">
<div class="wrap">
<p class="eyebrow">Who we are</p>
<h1>Your neighbours, standing for the parish</h1>
<p class="lead">Shinfield Parish Council has been getting things done. We want that to carry on after May 2027, with parish councillors who answer to residents and not to a national political party.</p>
<ul class="ab-points">
<li class="reveal"><svg class="ab-icon" viewBox="0 0 48 48" width="48" height="48" aria-hidden="true" focusable="false"><circle cx="16" cy="17" r="6"/><circle cx="33" cy="19" r="5"/><path d="M5 39c0-7 5-11 11-11s11 4 11 11M29 29c7-1 14 2 14 10"/></svg><p><strong>11 of 15</strong> parish councillors have no political party label today.</p></li>
<li class="reveal"><svg class="ab-icon" viewBox="0 0 48 48" width="48" height="48" aria-hidden="true" focusable="false"><path d="M24 43s13-12 13-22a13 13 0 0 0-26 0c0 10 13 22 13 22z"/><circle cx="24" cy="21" r="5"/></svg><p>We would like a <strong>local independent candidate in every ward</strong> in Shinfield parish.</p></li>
<li class="reveal"><svg class="ab-icon" viewBox="0 0 48 48" width="48" height="48" aria-hidden="true" focusable="false"><path d="M8 40V22l16-12 16 12v18z"/><path d="M19 40V28h10v12"/></svg><p>Open to <strong>anyone who lives, works or studies</strong> in the parish and shares our aims.</p></li>
</ul>
</div>
</section>

<section class="section section-alt" aria-labelledby="people-h">
<div class="wrap">
<h2 id="people-h">The people</h2>
{% set peopleFull = true %}
{% include "partials/people.njk" %}
<p>More local people are joining. <a href="/stand-with-us/">Could it be you?</a></p>
</div>
</section>

<section class="section" aria-labelledby="committees-h">
<div class="wrap">
<h2 id="committees-h">Who does the committee work</h2>
<p class="lead">One dot is one parish councillor. See it at a glance.</p>
{% include "partials/committees.njk" %}
<p><a href="/local-work/">See what's been done, and who did what</a></p>
</div>
</section>

<section class="section section-alt" id="why" aria-labelledby="why-h">
<div class="wrap">
<h2 id="why-h">Why vote for an independent?</h2>
<p class="lead">Every candidate will say they are local and care. So here is what is different about ours.</p>
<ul class="cards cards-3 reasons ab-reasons">
<li class="card reveal"><svg class="ab-icon" viewBox="0 0 48 48" width="48" height="48" aria-hidden="true" focusable="false"><path d="M8 12h32v20H22l-9 8v-8H8z"/><path d="M15 19h18M15 25h11"/></svg><h3>They answer to you</h3><p>Not to a national party. Not to a head office.</p></li>
<li class="card reveal"><svg class="ab-icon" viewBox="0 0 48 48" width="48" height="48" aria-hidden="true" focusable="false"><path d="M10 40V10M10 12h24l-5 7 5 7H10"/><path d="M6 6l36 36" class="ab-strike"/></svg><h3>No party line</h3><p>Nobody tells them how to vote. Each one makes up their own mind.</p></li>
<li class="card reveal"><svg class="ab-icon" viewBox="0 0 48 48" width="48" height="48" aria-hidden="true" focusable="false"><path d="M6 40h36M10 40V24l14-10 14 10v16"/><path d="M24 14V6M20 9h8M20 40V30h8v10"/></svg><h3>Parish only</h3><p>We stand for Shinfield Parish Council. Not the borough. Not Parliament.</p></li>
</ul>
<p class="why-name reveal"><strong>Why the shared name?</strong> So you can find an independent on the ballot paper. {% if site.ecRegistered %}We have registered{% else %}We are registering{% endif %} with the Electoral Commission, which protects the name and lets our candidates share one emblem. That makes it easier for you to know who you are voting for.</p>
<p class="ab-fair reveal">We are not against any party. Party candidates are local people too, and some do good work. Four seats have gone to a national party since December 2025. We want a balance, so no one party runs the parish. How you vote for the borough or for Parliament is your business.</p>
{% if not build.isProduction %}<p><mark class="placeholder">For Brett: you were asked to stand for a national party and said no. If you are happy to say so, a line such as "One of us was asked to stand for a national party. He said no, and started this instead." would go here. Saying the parties "have been told" to recruit needs something we can show, such as a letter or a public statement.</mark></p>{% endif %}
</div>
</section>

<section class="section" aria-labelledby="stand-h">
<div class="wrap">
<p class="statement reveal" id="statement">Local people, local decisions, no party whip.</p>
<h2 id="stand-h">What we stand for</h2>
<p>The things the parish council looks after, and you use every day. None of it is left or right.</p>
<ul class="ab-things">
<li class="reveal"><svg class="ab-icon" viewBox="0 0 48 48" width="48" height="48" aria-hidden="true" focusable="false"><rect x="6" y="12" width="36" height="24" rx="2"/><path d="M24 12v24"/><circle cx="24" cy="24" r="5"/></svg><span>Sports pitches and pavilions</span></li>
<li class="reveal"><svg class="ab-icon" viewBox="0 0 48 48" width="48" height="48" aria-hidden="true" focusable="false"><path d="M10 40L20 10M38 40L28 10M17 19h14M14 30h20"/></svg><span>Play areas</span></li>
<li class="reveal"><svg class="ab-icon" viewBox="0 0 48 48" width="48" height="48" aria-hidden="true" focusable="false"><path d="M24 42V28"/><path d="M24 6c8 0 13 6 13 12s-5 11-13 11-13-5-13-11S16 6 24 6z"/></svg><span>The parks and open spaces the parish council owns</span></li>
<li class="reveal"><svg class="ab-icon" viewBox="0 0 48 48" width="48" height="48" aria-hidden="true" focusable="false"><path d="M6 40h36M9 40V20h30v20M5 20l19-12 19 12"/><path d="M20 40V28h8v12"/></svg><span>Community buildings and allotments</span></li>
<li class="reveal"><svg class="ab-icon" viewBox="0 0 48 48" width="48" height="48" aria-hidden="true" focusable="false"><path d="M8 20v8h7l12 9V11l-12 9z"/><path d="M33 18c2 2 2 10 0 12M38 14c4 5 4 15 0 20"/></svg><span>The parish's voice on planning</span></li>
</ul>
<p class="small-note">Some parks in the parish belong to Wokingham Borough Council, not the parish council.</p>
<ul class="ab-promises">
<li><strong>Parish before party.</strong> Decisions made by residents, answering to residents.</li>
<li><strong>Getting things done.</strong> With whoever else is elected.</li>
<li><strong>Straight answers</strong> about what the parish council can do, and what it can only influence. <a href="/what-a-councillor-does/">What a parish councillor can do</a></li>
<li><strong>A short manifesto.</strong> A few shared priorities, taken from what residents tell us. <a href="/have-your-say/">Have your say</a></li>
</ul>
</div>
</section>

<section class="section section-alt" aria-labelledby="run-h">
<div class="wrap">
<h2 id="run-h">How we are run</h2>
<p>Our draft rules will be agreed at our founding meeting. In short:</p>
<ul class="cards cards-3 run-cards">
<li class="card reveal"><h3>Free to join</h3><p>Members can't belong to another registered party.</p></li>
<li class="card reveal"><h3>Run by members</h3><p>A committee of 4 to 10, elected by members every year.</p></li>
<li class="card reveal"><h3>No whip</h3><p>Nobody can tell a parish councillor how to vote. The council's Code of Conduct comes first.</p></li>
<li class="card reveal"><h3>Candidates chosen fairly</h3><p>A panel of 3 talks with each person. The committee approves by majority.</p></li>
<li class="card reveal"><h3>Open money</h3><p>2 unrelated people sign off every payment. Nothing from other political parties.</p></li>
<li class="card reveal"><h3>Voluntary</h3><p>Everyone is a volunteer. Expenses are repaid against receipts.</p></li>
</ul>
</div>
</section>

<section class="section" aria-labelledby="questions">
<div class="wrap faq-wide">
<h2 id="questions">Questions people ask</h2>
<div class="faq">
<details>
<summary id="party-q">Aren't you just another party?</summary>
<p>On paper, yes, but only a <strong>minor party</strong>. We know it's ironic.</p>
<p>A minor party can only stand in parish council elections. It can't stand for the borough council or for Parliament.</p>
<p>{% if site.ecRegistered %}We registered{% else %}We're registering{% endif %} for one reason: so the ballot paper shows clearly who is an independent, and not from a national party. It protects our name and lets our candidates share one emblem, so you can find us in every ward.</p>
<p>Anyone can still stand for the parish council with no party at all. What we don't have is a national party, a head office or a party line.</p>
</details>
<details>
<summary>Will someone tell your parish councillors how to vote?</summary>
<p>No. Each one votes the way they think is right for the parish. We share a name and a few simple principles, not a party line.</p>
</details>
<details>
<summary>Are you against the political parties?</summary>
<p>No. People from any party can make good parish councillors, and some of today's councillors belong to one. We'll work with whoever is elected. We want a balance, so no one party runs the parish.</p>
</details>
<details>
<summary>Do I have to give up my own politics to join or help?</summary>
<p>No. How you vote in borough or general elections is your business, and we'll never ask.</p>
</details>
<details>
<summary>Are you part of the parish council?</summary>
<p>No. We're a separate group of local people, and we don't speak for the council. For the council itself, go to the <a href="{{ site.links.parishCouncil }}">Shinfield Parish Council website</a>.</p>
</details>
<details>
<summary>What can a parish councillor actually change?</summary>
<p>More than most people think, and less than some promise. Read <a href="/what-a-councillor-does/">what a parish councillor can do</a>, and what the parish council can't.</p>
</details>
<details>
<summary>How do I vote for an independent?</summary>
<p>On {{ site.electionDateText }}, look for Shinfield Parish Independents next to candidates' names on your ballot paper{% if not site.ecRegistered %}, once our registration is confirmed{% endif %}. <a href="/how-to-vote/">See how to vote, step by step</a>.</p>
</details>
<details>
<summary>Who started it?</summary>
<p>{{ site.founder.name }}, a long-time resident. He joined the parish council in November 2023 with no background in local government, and now chairs its Facilities Committee. He started this group as a resident, not on behalf of the council.</p>
</details>
</div>
</div>
</section>
