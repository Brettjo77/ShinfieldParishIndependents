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
<p class="lead">No party headquarters. No orders from political parties. Just local people deciding what&rsquo;s best for Shinfield.</p>
<p class="hero-look">On 6 May, look for this name: <strong class="hero-name">Shinfield Parish Independents</strong></p>
<p class="btns"><a class="btn" href="#why">Why vote for us</a> <a class="btn btn-secondary" href="/how-to-vote/">How to vote</a></p>
<p class="hero-small"><a href="/stand-with-us/">Thinking of standing?</a></p>
</div>
<div class="hero-art">
<p class="countdown" data-until="{{ site.electionDate }}" hidden><span class="countdown-n"></span> <span class="countdown-label">days until you vote</span></p>
<div class="hero-ballot">
{% include "partials/ballot.njk" %}
</div>
</div>
</div>
</section>

<section class="section" id="why" aria-labelledby="why-h">
<div class="wrap">
<h2 id="why-h">Four reasons to vote for us</h2>
<ul class="cards cards-4 reasons">
<li class="card reveal"><h3>Things you can see and use</h3><p>A pitch to play on. A place to ride a bike. A hall to meet in. Judge us on what gets done.</p></li>
<li class="card reveal"><h3>We answer to you</h3><p>Nobody tells us how to vote. No party line. No head office. Each of us decides what is right for the parish.</p></li>
<li class="card reveal"><h3>It's your money</h3><p>A Band D home pays about {{ site.figures.bandDRounded }} a year to the parish council. It should be spent here, by people who live here.</p></li>
<li class="card reveal"><h3>This vote is separate</h3><p>Vote how you like for the borough or for Parliament. The parish paper is only about local things.</p></li>
</ul>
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
<p>National parties are now standing for parish seats. We think the parish should be run by local people who care about where we live, not by party politics.</p>
{% include "partials/people.njk" %}
<p><a href="/about/">More about us, and why we share one name</a></p>
</div>
</section>

<section class="section section-alt" aria-labelledby="money-h">
<div class="wrap">
<h2 id="money-h">Your money, and what it can do</h2>
{%- if not build.isProduction %}
<p><mark class="placeholder">For Brett to decide: keep this money section, shorten it, or remove it?</mark></p>
{%- endif %}
<ul class="facts">
<li class="reveal"><span class="fact-number">{{ site.figures.bandDRounded }}</span> <span class="fact-label">a year from a Band D home goes to the parish council</span></li>
<li class="reveal"><span class="fact-number">{{ site.seats }}</span> <span class="fact-label">councillors decide how it is spent. None of them is paid</span></li>
<li class="reveal"><span class="fact-number">{{ site.wardCount }}</span> <span class="fact-label">wards, and every seat is up for election</span></li>
</ul>
<div class="two-col">
<div class="panel panel-can"><h3>The parish council looks after</h3><p>Pitches, play areas, halls, open spaces and allotments. It also gives grants to local clubs.</p></div>
<div class="panel panel-cannot"><h3>What we can't do, and we won't pretend</h3><p>Roads, bins, schools and new housing are decided by Wokingham Borough Council. We tell them what residents think. We won't promise what we can't deliver.</p></div>
</div>
<p><a href="/what-a-councillor-does/">See what a parish councillor can do, and can't</a></p>
</div>
</section>

<section class="section" aria-labelledby="vote-h">
<div class="wrap">
<h2 id="vote-h">How to vote for us</h2>
{% include "partials/vote-steps.njk" %}
<p><a class="btn" href="/how-to-vote/">How to vote, step by step</a></p>
</div>
</section>
{%- if state.showLaunchMeeting %}

<section class="section section-alt">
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
