---
layout: layouts/base.njk
title: "Shinfield Parish Independents: local people standing for the parish"
description: "Local independents who want the parish council's good work to carry on. Standing on Thursday 6 May 2027, not tied to any national party. Stand or help with us."
permalink: /
cta: stand
jsonld: true
---
<section class="hero">
<div class="wrap">
<p class="eyebrow">Shinfield Parish Council election · {{ site.electionDateText }}</p>
<h1>Local people who get things done for the parish. Not tied to any national party.</h1>
<p class="lead">Independents on Shinfield Parish Council have helped get real things moving: a 58-year lease for High Copse, a padel plan that 94% of 307 residents backed, and a cycling and BMX area at the Manor. We want that work to carry on, on a council that isn't run by one party.</p>
<p>Shinfield Parish Independents is a group of local people standing for the parish council in May 2027. We share one name on the ballot so you can find us.</p>
<p class="btns"><a class="btn" href="/stand-with-us/">Could you stand?</a> <a class="btn btn-secondary" href="/stand-with-us/#advocate">Help without standing</a></p>
<p><a href="/what-a-councillor-does/">What does a parish councillor do? See what the parish council can and can't decide</a></p>
<ul class="facts">
<li><span class="fact-number">{{ site.seats }}</span> <span class="fact-label">seats on the parish council</span></li>
<li><span class="fact-number">{{ site.majority }}</span> <span class="fact-label">seats make a majority, and we don't want one party holding them all</span></li>
{%- if not (build.isProduction and (site.wardCount | isPh)) %}
<li><span class="fact-number">{{ site.wardCount | ph | safe }}</span> <span class="fact-label">wards across the parish</span></li>
{%- endif %}
</ul>
</div>
</section>

<section class="section section-alt">
<div class="wrap">
<h2>Our three principles</h2>
<ul class="cards cards-3">
<li class="card"><h3>Parish before party</h3><p>We only make promises about things the parish council can actually decide: pitches, play areas, halls, open spaces and its say on planning.</p></li>
<li class="card"><h3>Working with everyone</h3><p>We're not here to oppose any party. We'll work with every councillor, whoever is elected, to get things done for the parish.</p></li>
<li class="card"><h3>No whip</h3><p>In politics, a "whip" tells councillors how to vote. We don't have one. Every councillor elected for Shinfield Parish Independents votes the way they think is right for the parish.</p></li>
</ul>
<p><a href="/about/#questions">Aren't you just another party? Read our answers</a></p>
</div>
</section>

<section class="section">
<div class="wrap prose">

## Why we're standing in 2027

Parish councils look after the things on our doorstep: pitches, play areas, halls, open spaces, and the parish's say on planning applications. Those decisions work best when councillors answer to the parish, not to a national party.

On {{ site.electionDateText }} all {{ site.seats }} seats are up for election. Right now, most councillors were elected without a party label, and they've worked together to get things moving at High Copse and the Manor. We want that to carry on. Some councillors from parties is fine. We just don't want the council run by one party. So we're bringing together local people who'll think for themselves, put the parish before party and stand in every ward.

## However you vote elsewhere

It doesn't matter how you vote in borough or general elections. Those are about national and borough politics. The parish is about pitches, play areas, halls and paths, and there's no party-political way to fix a playground fence.

A good parish council works as a team: people with different views getting on with projects together, not voting along party lines. It's more Vicar of Dibley than The West Wing.

[See what the parish council has been working on, and who we are](/about/#record)

</div>
</section>

<section class="section section-alt">
<div class="wrap">
<h2>How we will look on the ballot</h2>
{% include "partials/ballot.njk" %}
</div>
</section>

<section class="section">
<div class="wrap">
<h2>Work we want to see finished</h2>
<ul class="cards cards-4">
<li class="card"><h3>High Copse</h3><p>The council has agreed a 58-year lease with the University of Reading, and the University has agreed in principle to more land. Next could be a full-size 3G pitch at High Copse, if the Football Foundation funds about 75% of the cost.</p></li>
<li class="card"><h3>Padel courts</h3><p>307 residents replied to the padel consultation and 94% supported it. The University of Reading has given permission to move to a planning application. This is not planning permission yet.</p></li>
<li class="card"><h3>Cycling and BMX at the Manor</h3><p>A cycling and BMX area at the Manor, on a temporary licence from the University. An extension to June 2027 is agreed in principle.</p></li>
<li class="card"><h3>Straight answers</h3><p>We'll say clearly what the parish council can do, what it can't, and why.</p></li>
</ul>
</div>
</section>

<section class="section section-alt">
<div class="wrap">
<h2>Three ways in</h2>
<ul class="cards cards-3">
<li class="card card-action"><h3>Join</h3><p>Put your name down as a supporter. We'll keep you posted and invite you to meetings.</p><p><a class="btn btn-secondary" href="/stand-with-us/?role=join#signup">Join us</a></p></li>
<li class="card card-action"><h3>Stand</h3><p>You don't need experience or a party. You need to care about the parish and give {{ site.timeCommitment }}. Our founder had no council experience when he joined in 2025.{% include "partials/contact-by.njk" %}</p><p><a class="btn" href="/stand-with-us/">Could you stand?</a></p></li>
<li class="card card-action"><h3>Help</h3><p>Not ready to stand? You can still help. Talk to neighbours, share our posts, put a few leaflets through doors on your street or put a poster in your window. Whatever your politics, you're welcome.</p><p><a class="btn btn-secondary" href="/stand-with-us/#advocate">Help without standing</a></p></li>
</ul>
</div>
</section>
{%- if state.showLaunchMeeting %}

<section class="section">
<div class="wrap prose">
<h2>Public launch meeting</h2>
<p class="meeting-when"><strong>{{ site.launchMeeting.date }}, {{ site.launchMeeting.venue }}</strong>{% if not site.launchMeeting.confirmed %} (to be confirmed){% endif %}</p>
<p>Come and hear what a parish councillor really does, what the parish council has been working on, and how you could stand or help. It's free, everyone's welcome, and there's step-free access. The kettle will be on.</p>
{%- if state.calendarFile %}
<p><a href="/launch-meeting.ics" download>Add to your calendar</a></p>
{%- endif %}
</div>
</section>
{%- endif %}
