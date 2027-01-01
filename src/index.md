---
layout: layouts/base.njk
title: "Shinfield Parish Independents: local people looking after your parish"
description: "Local people looking after Shinfield's parks, pitches and halls. We answer to you, not to a national party. Look for our name on Thursday 6 May 2027."
permalink: /
cta: vote
jsonld: true
---
<section class="hero hero-vote">
<img class="hero-bg" src="/assets/img/places/parish-sunset.webp" alt="Shinfield from above at sunset, with homes, fields and roads stretching to the horizon." width="1200" height="545">
<div class="wrap hero-grid">
<div class="hero-text">
<p class="eyebrow">Parish council election · {{ site.electionDateText }}</p>
<h1>Let&rsquo;s finish what we started.</h1>
<p class="hero-sub">Local people on your parish council have been getting things done.</p>
<ul class="hero-areas"><li><svg viewBox="0 0 24 24" width="28" height="28" aria-hidden="true" focusable="false"><path d="M12 21v-7"/><path d="M12 14c-4 0-6-2.5-6-6 0-2.5 2.5-5 6-5s6 2.500 6 5c0 3.500-2 6-6 6z"/></svg><span>Green spaces</span></li><li><svg viewBox="0 0 24 24" width="28" height="28" aria-hidden="true" focusable="false"><circle cx="12" cy="12" r="9"/><path d="M3.500 9.500c5 1 12 1 17 0"/><path d="M12 3c-3 5-3 13 0 18"/></svg><span>Sport</span></li><li><svg viewBox="0 0 24 24" width="28" height="28" aria-hidden="true" focusable="false"><circle cx="12" cy="7" r="3.500"/><path d="M5 21c0-4 3-7 7-7s7 3 7 7"/></svg><span>Young people</span></li><li><svg viewBox="0 0 24 24" width="28" height="28" aria-hidden="true" focusable="false"><circle cx="8" cy="8" r="3"/><circle cx="17" cy="9" r="2.500"/><path d="M2.500 20c0-3.500 2.500-6 5.500-6s5.500 2.500 5.500 6"/><path d="M15 14.500c3 0 5.500 2 5.500 5.500"/></svg><span>Community groups</span></li><li><svg viewBox="0 0 24 24" width="28" height="28" aria-hidden="true" focusable="false"><path d="M12 3a9 9 0 100 18c1.500 0 2-1 2-2s-.5-2 1-2h2a4 4 0 004-4c0-5-4-10-9-10z"/><circle cx="8" cy="10" r="1"/><circle cx="12" cy="7.500" r="1"/><circle cx="16" cy="10" r="1"/></svg><span>The arts</span></li></ul>
<p class="hero-sub hero-sub-ask">Vote to keep that going.</p>
<p class="hero-tag">{{ site.tagline }}.</p>
<ul class="hero-nos">
<li class="no"><svg class="mark" viewBox="0 0 24 24" width="24" height="24" aria-hidden="true" focusable="false"><path d="M7 7l10 10"/><path d="M17 7L7 17"/></svg><span>No party headquarters</span></li>
<li class="no"><svg class="mark" viewBox="0 0 24 24" width="24" height="24" aria-hidden="true" focusable="false"><path d="M7 7l10 10"/><path d="M17 7L7 17"/></svg><span>No orders from political parties</span></li>
<li class="yes"><svg class="mark" viewBox="0 0 24 24" width="24" height="24" aria-hidden="true" focusable="false"><path d="M6 12.5l4.2 4.2L18 8"/></svg><span>Just local people deciding what&rsquo;s best for Shinfield</span></li>
</ul>
<p class="btns"><a class="btn" href="/about/#why">Why vote for an independent?</a> <a class="btn btn-secondary" href="/how-to-vote/">How to vote</a></p>
</div>
<div class="hero-art">
<p class="hero-look">On 6 May, look for this name: <strong class="hero-name">Shinfield Parish Independents</strong></p>
<p class="countdown" data-until="{{ site.electionDate }}" hidden><span class="countdown-n"></span> <span class="countdown-label">days until you vote</span></p>
</div>
</div>
</section>

<section class="section why" aria-labelledby="why-h">
<div class="wrap">
<p class="eyebrow eyebrow-big">Why we exist</p>
<h2 id="why-h">Everyone standing is local. The difference is who they answer to.</h2>
<p class="lead">Shinfield Parish Independents candidates have no national party behind them, and nobody telling them how to vote. They answer to you.</p>
<div class="why-grid">
<div class="why-card why-card-wide reveal">
<h3>Every seat is up for election</h3>
<p>The parish council has 15 seats today. Three more are being added in May, after a review by Wokingham Borough Council. So on {{ site.electionDate | longDate }} you choose all {{ site.seats }}.</p>
{% include "partials/swing.njk" %}
<p class="swing-line"><span class="swing-now" aria-hidden="true">15 seats today</span><span class="swing-next">All {{ site.seats }} seats. You decide.</span></p>
<ul class="swing-key">
<li><span class="key key-none"></span> Today: 11 councillors with no party label</li>
<li><span class="key key-party"></span> Today: 4 elected for a national party</li>
<li><span class="key key-open"></span> {{ site.electionDate | longDate }}: {{ site.seats }} seats, all open.</li>
</ul>
</div>
<div class="why-card reveal">
<h3>What is changing</h3>
<p>National political parties are now standing for parish council seats. Four seats on Shinfield Parish Council have gone to the Conservatives since December 2025.</p>
<p>We are not against that. They are local people too, and some do good work.</p>
<p class="why-balance">We want a balance, so no one party runs the parish.</p>
<div class="why-cando">
<h4>Know what a parish councillor can do</h4>
<ul>
<li class="yes"><svg class="mark" viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" focusable="false"><path d="M6 12.500l4.200 4.200L18 8"/></svg><span>Parks, pitches, play areas and halls</span></li>
<li class="yes"><svg class="mark" viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" focusable="false"><path d="M6 12.500l4.200 4.200L18 8"/></svg><span>The parish part of your council tax</span></li>
<li class="no"><svg class="mark" viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" focusable="false"><path d="M7 7l10 10"/><path d="M17 7L7 17"/></svg><span>Not planning decisions, roads or bins</span></li>
</ul>
<p><a href="/what-a-councillor-does/">See the full list</a></p>
</div>
</div>
</div>
<div class="why-party reveal">
<h3>Wait, isn&rsquo;t this a political party?</h3>
<p class="why-party-yes">On paper, yes. A minor one. We know, it&rsquo;s ironic.</p>
<ul class="why-party-points">
<li><strong>Why register?</strong> So the ballot paper shows clearly who is standing as an independent, and not for a national party. One protected name. One emblem.</li>
<li><strong>What is a &ldquo;minor party&rdquo;?</strong> The smallest kind. It can only stand in parish council elections. Not the borough. Not Parliament.</li>
</ul>
<p class="why-party-no">No national party. No party line. Each of us makes up our own mind.</p>
<p><a href="/about/#party-q">The longer answer</a></p>
</div>
</div>
</section>

<section class="section section-alt" aria-labelledby="next-h">
<div class="wrap">
<p class="eyebrow">Still to finish</p>
<h2 id="next-h">What we&rsquo;d like to see through</h2>
<p>Shinfield Parish Independents candidates want to see these through. None is promised. Each still needs an agreement, money or planning permission.</p>
<ul class="next-grid">
<li class="next-card next-card-lead reveal"><img src="/assets/img/places/padel-impression.webp" alt="An artist's impression of three blue padel courts with a small seating area, beside the High Copse pavilion." width="640" height="360" loading="lazy"><div><h3>Padel courts at High Copse</h3><p>More than 300 residents answered, and more than 9 in 10 said yes. The plan is three outdoor, floodlit courts beside the pavilion, with two built first. The University of Reading has agreed in principle.</p><p>The next step is a planning application. There is no permission yet.</p><p class="small-note">The picture shows how the courts could look. It is not a final design.</p></div></li>
<li class="next-card reveal"><h3>A 3G pitch at High Copse</h3><p>A full-size, floodlit pitch for 68 local football teams, schools and walking football. The University of Reading has agreed in principle. It still needs Football Foundation funding and planning permission.</p></li>
<li class="next-card reveal"><h3>Keeping the Manor Trail Park</h3><p>The bike trial ended in November 2026. The University has agreed in principle to extend it. It is not signed yet.</p></li>
<li class="next-card next-card-you reveal"><h3>Your idea</h3><p>It doesn&rsquo;t have to be sport. Tell us what your part of the parish needs.</p><p><a class="btn" href="/have-your-say/">Suggest an idea</a></p></li>
</ul>
</div>
</section>

<section class="section" aria-labelledby="done-h">
<div class="wrap">
<h2 id="done-h">What independent councillors have helped drive</h2>
<p>Three examples. These were decisions of the whole parish council.</p>
{% set storyLimit = 3 %}
{% include "partials/stories.njk" %}
<p><a class="btn btn-secondary" href="/local-work/">See everything that&rsquo;s been done</a></p>
</div>
</section>

<section class="section" aria-labelledby="who-h">
<div class="wrap">
<h2 id="who-h">Who we are</h2>
<p>We are your neighbours. Some of us are already parish councillors, elected or chosen without a party.</p>
{% include "partials/people.njk" %}
<p><a href="/about/">More about us</a> · <a href="/about/#committees-h">Who does the committee work</a></p>
</div>
</section>

<section class="wanted" aria-labelledby="wanted-h">
<div class="wrap split">
<div>
<p class="eyebrow">Stand with us</p>
<h2 id="wanted-h">We&rsquo;re looking for independents</h2>
<p class="lead">We want a local independent standing in every ward. You don&rsquo;t need experience. You don&rsquo;t need a party.</p>
<ul class="hero-nos wanted-list">
<li class="yes reveal"><svg class="mark" viewBox="0 0 24 24" width="24" height="24" aria-hidden="true" focusable="false"><path d="M6 12.5l4.2 4.2L18 8"/></svg><span>You live or work in Shinfield parish</span></li>
<li class="yes reveal"><svg class="mark" viewBox="0 0 24 24" width="24" height="24" aria-hidden="true" focusable="false"><path d="M6 12.5l4.2 4.2L18 8"/></svg><span>You belong to no political party</span></li>
<li class="yes reveal"><svg class="mark" viewBox="0 0 24 24" width="24" height="24" aria-hidden="true" focusable="false"><path d="M6 12.5l4.2 4.2L18 8"/></svg><span>You care about where we live</span></li>
</ul>
<p class="btns"><a class="btn btn-on-dark" href="/stand-with-us/?role=candidate#signup">Stand as an independent</a> <a class="btn btn-secondary" href="/stand-with-us/#signup">Suggest someone</a></p>
</div>
<div class="poster reveal">
<p class="poster-kicker">{{ site.seats }} seats. {{ site.wardCount }} wards. One could be yours.</p>
<p class="poster-figs"><svg class="fig fig-none" viewBox="0 0 24 34" width="24" height="34" aria-hidden="true" focusable="false"><circle cx="12" cy="7" r="5.5"/><path d="M3 32v-9a9 9 0 0 1 18 0v9z"/></svg><svg class="fig fig-none" viewBox="0 0 24 34" width="24" height="34" aria-hidden="true" focusable="false"><circle cx="12" cy="7" r="5.5"/><path d="M3 32v-9a9 9 0 0 1 18 0v9z"/></svg><svg class="fig fig-none" viewBox="0 0 24 34" width="24" height="34" aria-hidden="true" focusable="false"><circle cx="12" cy="7" r="5.5"/><path d="M3 32v-9a9 9 0 0 1 18 0v9z"/></svg><svg class="fig fig-you" viewBox="0 0 24 34" width="24" height="34" aria-hidden="true" focusable="false"><circle cx="12" cy="7" r="5.5"/><path d="M3 32v-9a9 9 0 0 1 18 0v9z"/></svg><svg class="fig fig-none" viewBox="0 0 24 34" width="24" height="34" aria-hidden="true" focusable="false"><circle cx="12" cy="7" r="5.5"/><path d="M3 32v-9a9 9 0 0 1 18 0v9z"/></svg><svg class="fig fig-none" viewBox="0 0 24 34" width="24" height="34" aria-hidden="true" focusable="false"><circle cx="12" cy="7" r="5.5"/><path d="M3 32v-9a9 9 0 0 1 18 0v9z"/></svg><svg class="fig fig-none" viewBox="0 0 24 34" width="24" height="34" aria-hidden="true" focusable="false"><circle cx="12" cy="7" r="5.5"/><path d="M3 32v-9a9 9 0 0 1 18 0v9z"/></svg></p>
<p class="poster-title">Could it be you?</p>
<p class="poster-roles-all">A parent. A nurse. A renter. A farmer. Someone new to the village. Someone who has lived here all their life.</p>
{% include "partials/roles.njk" %}
<p class="poster-foot">You don&rsquo;t need experience. You need to care about where we live.</p>
<p><a class="btn" href="/stand-with-us/?role=candidate#signup">Yes, tell me more</a></p>
</div>
</div>
</section>

<section class="section section-alt" aria-labelledby="vote-h">
<div class="wrap">
<h2 id="vote-h">How to vote for an independent</h2>
{% include "partials/vote-steps.njk" %}
<p><a class="btn" href="/how-to-vote/">How to vote, step by step</a></p>
</div>
</section>
{%- if state.showLaunchMeeting %}

<section class="section">
<div class="wrap prose">
<h2>Come and meet us</h2>
<p class="meeting-when"><strong>{{ site.launchMeeting.date }}, {{ site.launchMeeting.venue }}</strong>{% if not site.launchMeeting.confirmed %} (to be confirmed){% endif %}</p>
<p>Hear what the parish council has been doing, and ask us anything. It's free, everyone is welcome, and there's step-free access. The kettle will be on.</p>
{%- if state.calendarFile %}
<p><a href="/launch-meeting.ics" download>Add to your calendar</a></p>
{%- endif %}
</div>
</section>
{%- endif %}
