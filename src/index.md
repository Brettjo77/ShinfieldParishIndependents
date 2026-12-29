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
<h1>Local people looking after your parks, pitches and halls.</h1>
<p class="hero-tag">{{ site.tagline }}.</p>
<ul class="hero-nos">
<li class="no"><svg class="mark" viewBox="0 0 24 24" width="24" height="24" aria-hidden="true" focusable="false"><path d="M7 7l10 10"/><path d="M17 7L7 17"/></svg><span>No party headquarters</span></li>
<li class="no"><svg class="mark" viewBox="0 0 24 24" width="24" height="24" aria-hidden="true" focusable="false"><path d="M7 7l10 10"/><path d="M17 7L7 17"/></svg><span>No orders from political parties</span></li>
<li class="yes"><svg class="mark" viewBox="0 0 24 24" width="24" height="24" aria-hidden="true" focusable="false"><path d="M6 12.5l4.2 4.2L18 8"/></svg><span>Just local people deciding what&rsquo;s best for Shinfield</span></li>
</ul>
<p class="hero-look">On 6 May, look for this name: <strong class="hero-name">Shinfield Parish Independents</strong></p>
<p class="btns"><a class="btn" href="/about/#why">Why vote for an independent?</a> <a class="btn btn-secondary" href="/how-to-vote/">How to vote</a></p>
</div>
<div class="hero-art">
<p class="countdown" data-until="{{ site.electionDate }}" hidden><span class="countdown-n"></span> <span class="countdown-label">days until you vote</span></p>
</div>
</div>
</section>

<section class="section why" aria-labelledby="why-h">
<div class="wrap">
<p class="eyebrow">Why we exist</p>
<h2 id="why-h">Most of your parish council has no party. We want to keep it that way.</h2>
<div class="why-grid">
<div class="why-card reveal">
<h3><span class="why-num">1</span> Your council today</h3>
{%- set dotsNo = 11 %}{% set dotsParty = 4 %}{% set dotsBig = false %}
{% include "partials/dots.njk" %}
<p>There are 15 parish councillors. One dot is one councillor.</p>
</div>
<div class="why-card reveal">
<h3><span class="why-num">2</span> What that council has done</h3>
<ul class="why-list">
<li>A new orchard where there was a mess</li>
<li>A free pitch where anyone can play</li>
<li>A place to ride bikes at The Manor</li>
<li>A long lease that keeps High Copse for sport</li>
</ul>
<p>The whole council agreed these. Councillors with no party label proposed or chaired much of the work. <a href="/local-work/">See who did what</a></p>
</div>
<div class="why-card reveal">
<h3><span class="why-num">3</span> What is changing</h3>
<p>National parties are now standing for parish seats. Four seats have gone to a national party since December 2025.</p>
<p>On {{ site.electionDate | longDate }}, all {{ site.seats }} seats are up for election.</p>
</div>
</div>
<p class="why-so">Party councillors are welcome, and we work with them. But we don&rsquo;t think any one party should run the parish. So local independents are standing together, under one name you can find on the ballot paper.</p>
</div>
</section>

<section class="section section-alt" aria-labelledby="done-h">
<div class="wrap">
<h2 id="done-h">What independent councillors have helped do</h2>
<p>These were decisions of the whole parish council. Tap any story to see who did what, and how to check it.</p>
{% set storyLimit = 4 %}
{% include "partials/stories.njk" %}
<p><a class="btn btn-secondary" href="/local-work/">See everything that's been done</a></p>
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
<p class="eyebrow">Could it be you?</p>
<h2 id="wanted-h">We&rsquo;re looking for independents</h2>
<p class="lead">We want a local independent standing in every ward. You don&rsquo;t need experience. You don&rsquo;t need a party.</p>
<ul class="hero-nos wanted-list">
<li class="yes reveal"><svg class="mark" viewBox="0 0 24 24" width="24" height="24" aria-hidden="true" focusable="false"><path d="M6 12.5l4.2 4.2L18 8"/></svg><span>You live or work in Shinfield parish</span></li>
<li class="yes reveal"><svg class="mark" viewBox="0 0 24 24" width="24" height="24" aria-hidden="true" focusable="false"><path d="M6 12.5l4.2 4.2L18 8"/></svg><span>You belong to no political party</span></li>
<li class="yes reveal"><svg class="mark" viewBox="0 0 24 24" width="24" height="24" aria-hidden="true" focusable="false"><path d="M6 12.5l4.2 4.2L18 8"/></svg><span>You care about where we live</span></li>
</ul>
<p class="btns"><a class="btn btn-on-dark" href="/stand-with-us/?role=candidate#signup">Stand as an independent</a> <a class="btn btn-secondary" href="/stand-with-us/#signup">Suggest someone</a></p>
</div>
<ul class="facts facts-stack">
<li class="reveal"><span class="fact-number">{{ site.seats }}</span> <span class="fact-label">seats to fill on the parish council</span></li>
<li class="reveal"><span class="fact-number">{{ site.wardCount }}</span> <span class="fact-label">wards, and we want independents in every one</span></li>
</ul>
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
