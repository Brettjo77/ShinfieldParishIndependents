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
<p class="hero-sub">From green spaces and sport to young people, community groups and the arts, local people on your parish council have been getting things done. Vote to keep that going.</p>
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
<p class="eyebrow">Why we exist</p>
<h2 id="why-h">Everyone standing is local. The difference is who they answer to.</h2>
<p class="lead">Our candidates have no national party behind them and nobody telling them how to vote. They answer to you.</p>
<div class="why-grid">
<div class="why-card why-card-wide reveal">
<h3>Every seat is up for election</h3>
{% include "partials/swing.njk" %}
<p class="swing-line"><span class="swing-now" aria-hidden="true">15 seats today</span><span class="swing-next">All {{ site.seats }} seats. You decide.</span></p>
<ul class="swing-key">
<li><span class="key key-none"></span> Today: 11 councillors with no party label</li>
<li><span class="key key-party"></span> Today: 4 elected for a national party</li>
<li><span class="key key-open"></span> {{ site.electionDate | longDate }}: {{ site.seats }} seats, all open. {{ site.majority or 10 }} make a majority.</li>
</ul>
</div>
<div class="why-card reveal">
<h3>What is changing</h3>
<p>National parties are now standing for parish seats. Four seats have gone to one since December 2025.</p>
<p>We are not against that. They are local people too, and some do good work. We want a balance, so no one party runs the parish.</p>
<p><a href="/what-a-councillor-does/">What a parish councillor can do</a></p>
</div>
</div>
<p class="why-so">We&rsquo;re independents, standing together under one name. There&rsquo;s no national party behind us, no party line and no party pressure. We share a name so you can find us on the ballot paper. The law says a group has to register as a party to do that, so {% if site.ecRegistered %}we have{% else %}we are{% endif %}. That&rsquo;s the only reason.</p>
</div>
</section>

<section class="section section-alt" aria-labelledby="done-h">
<div class="wrap">
<h2 id="done-h">What independent councillors have helped drive</h2>
<p>Two examples. These were decisions of the whole parish council.</p>
{% set storyLimit = 2 %}
{% include "partials/stories.njk" %}
<p><a class="btn btn-secondary" href="/local-work/">See everything that&rsquo;s been done</a></p>
</div>
</section>

<section class="section" aria-labelledby="who-h">
<div class="wrap">
<h2 id="who-h">Who we are</h2>
<p>We are your neighbours. Some of us are already parish councillors, elected or chosen without a party.</p>
{% include "partials/people.njk" %}
<p><a href="/about/">More about us, and why we share one name</a></p>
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
<p class="poster-roles" aria-hidden="true"><span style="--i:0">A parent.</span><span style="--i:1">A nurse.</span><span style="--i:2">Someone new to the village.</span><span style="--i:3">A grandparent.</span><span style="--i:4">A builder.</span><span style="--i:5">A student.</span><span style="--i:6">Made Shinfield your home.</span><span style="--i:7">A carer.</span><span style="--i:8">A small business owner.</span><span style="--i:9">A renter.</span><span style="--i:10">A dog walker.</span><span style="--i:11">A teacher.</span><span style="--i:12">Someone who works from home.</span><span style="--i:13">A farmer.</span><span style="--i:14">A first-time buyer.</span><span style="--i:15">A coach.</span><span style="--i:16">A shop worker.</span><span style="--i:17">A volunteer.</span><span style="--i:18">A gardener.</span><span style="--i:19">Retired.</span><span style="--i:20">Lived here all your life.</span></p>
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
