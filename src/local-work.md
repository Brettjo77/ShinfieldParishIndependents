---
layout: layouts/base.njk
title: "What's been done · Shinfield Parish Independents"
description: "What Shinfield Parish Council has been getting done, who did what, and how to check each story yourself. The decisions were the council's, not ours."
permalink: /local-work/
cta: vote
---
<div class="page-banner"><img src="/assets/img/places/school-green-centre.webp" alt="School Green Centre in Shinfield, seen from above, with tables and orange parasols outside." width="960" height="549"></div>
<section class="section">
<div class="wrap">
<p class="eyebrow">What's been done</p>
<h1>Judge us on what gets done</h1>
<p class="lead">Here is what the parish council has been working on, and what our candidates did. Tap any story to check it yourself.</p>
<p>These were decisions of Shinfield Parish Council and its committees, made by councillors of every label, with council staff, clubs and partners. They are not ours to claim. We show them because this is the work we want to carry on.</p>
</div>
</section>

<section class="section section-alt" aria-labelledby="record">
<div class="wrap">
<h2 id="record">The story so far</h2>
{% set storyLimit = 0 %}
{% include "partials/stories.njk" %}
<p class="small-note">Being named here does not mean a person supports Shinfield Parish Independents, unless it says so. This site is not run by or connected with the parish council. Spotted a mistake? <a href="/contact/">Tell us</a> and we'll fix it.</p>
</div>
</section>

<section class="section" aria-labelledby="committees-h">
<div class="wrap">
<h2 id="committees-h">Who does the committee work</h2>
<p class="lead">One dot is one councillor. See it at a glance.</p>
<p class="dots-key"><span><span class="dot dot-none"></span> No party label</span> <span><span class="dot dot-party"></span> Elected for a national party</span></p>
<div class="council-dots reveal">
<h3>The whole council</h3>
{%- set dotsNo = 11 %}{% set dotsParty = 4 %}{% set dotsBig = true %}
{% include "partials/dots.njk" %}
<p><strong>11 of 15</strong> councillors have no party label. The council is chaired by Cllr Nigel Boyer, who has no party label.</p>
</div>
<p>Most of the council's work happens in its six committees. Every one is chaired by a councillor with no party label.</p>
{%- if not build.isProduction %}
<p><mark class="placeholder">Draft: members counted from each committee's page on the council website, and chairs from our review of the minutes. Brett to confirm they are current.</mark></p>
{%- endif %}
<ul class="cards cards-3 committees">
{%- for c in committees %}
{%- if not (build.isProduction and (c.chair | isPh)) %}
<li class="card reveal"><h3>{{ c.name }}</h3><p>{{ c.does }}</p>
{%- set dotsNo = c.noLabel %}{% set dotsParty = c.party %}{% set dotsBig = false %}
{% include "partials/dots.njk" %}
<p class="dots-count"><strong>{{ c.noLabel }} of {{ c.noLabel + c.party }}</strong> have no party label</p>
<p class="committee-chair"><strong>Chair:</strong> {{ c.chair | ph | safe }}{% if c.label %} <span class="tag tag-done">{{ c.label }}</span>{% endif %}</p></li>
{%- endif %}
{%- endfor %}
</ul>
<p class="small-note">Source: the councillor and committee pages on the <a href="{{ site.links.parishCouncil }}">Shinfield Parish Council</a> website, checked {{ "2026-12-28" | longDate }}. "No party label" means the council's website shows no party for that councillor. It does not mean they are part of Shinfield Parish Independents. Councillors of every label do the work.</p>
</div>
</section>
