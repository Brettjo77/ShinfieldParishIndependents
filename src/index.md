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
<p class="btns"><a class="btn" href="#why">Why vote for an independent?</a> <a class="btn btn-secondary" href="/how-to-vote/">How to vote</a></p>
<p class="hero-small"><a href="#wanted-h">We&rsquo;re looking for independents to stand. Could it be you?</a></p>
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
<h2 id="why-h">Four reasons to vote for an independent</h2>
<ul class="cards cards-4 reasons">
<li class="card reveal"><h3>Things you can see and use</h3><p>A pitch to play on. A place to ride a bike. A hall to meet in. Judge us on what gets done.</p></li>
<li class="card reveal"><h3>We answer to you</h3><p>Nobody tells us how to vote. No party line. No head office. Each of us decides what is right for the parish.</p></li>
<li class="card reveal"><h3>It's your money</h3><p>A Band D home pays about {{ site.figures.bandDRounded }} a year to the parish council. It should be spent here, by people who live here.</p></li>
<li class="card reveal"><h3>This vote is separate</h3><p>Vote how you like for the borough or for Parliament. The parish paper is only about local things.</p></li>
</ul>
<p class="why-name reveal"><strong>Why the shared name?</strong> Every one of our candidates is an independent. We share one name so you can find us on the ballot paper. To share a name, a group has to register with the Electoral Commission, so {% if site.ecRegistered %}we have{% else %}we are doing that{% endif %}. Nobody tells our councillors how to vote.</p>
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
