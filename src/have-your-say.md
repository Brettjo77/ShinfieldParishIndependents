---
layout: layouts/base.njk
title: "Have your say · Shinfield Parish Independents"
description: "Tell Shinfield Parish Independents what the parish council should do next: a 5-minute survey on facilities, priorities and how you like to be kept informed."
permalink: /have-your-say/
cta: help
---
<section class="section">
<div class="wrap prose">
<p class="eyebrow">Have your say</p>
<h1>What should the parish council do next?</h1>

Our candidates will stand on what residents tell us. The survey takes about 5 minutes.

This is our survey, not a Shinfield Parish Council consultation. The council runs its own consultations on its website.

The survey asks:

- Which parish facilities do you use, and what's missing?
- What is the one thing you'd most like the parish council to do in the next 4 years?
- How would you like the council to keep you informed?

The parish council looks after things like parks, sports pitches, play areas and community buildings. Roads, bins and planning decisions are Wokingham Borough Council's job, so we'll pass those comments on to the right place.

{% if site.surveyUrl | isPh %}
<p class="survey-soon"><strong>The survey opens soon.</strong>{% if not build.isProduction %} {{ site.surveyUrl | ph | safe }}{% endif %}</p>
{% else %}
<p><a class="btn" href="{{ site.surveyUrl }}">Take the survey<span class="btn-note"> (opens on {{ site.surveyProvider | ph | safe }}'s website)</span></a></p>
{% endif %}

## Got an idea now?

You don't have to wait for the survey. Email your idea to {% if site.email | isPh %}{{ site.email | ph | safe }}{% else %}<a href="mailto:{{ site.email }}?subject=An%20idea%20for%20the%20parish">{{ site.email }}</a>{% endif %}. It can be about anything the parish council looks after.
{% if not build.isProduction %}
<p><mark class="placeholder">Draft note: this mailbox is not set up yet. Do not go live until it is.</mark></p>
{% endif %}

We'll publish a summary of the results on this website. We never sell or share your details.

</div>
</section>
