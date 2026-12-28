---
layout: layouts/base.njk
title: "How to vote · Shinfield Parish Independents"
description: "How to vote for Shinfield Parish Independents on Thursday 6 May 2027: what to look for on the ballot paper, how many votes you have and what to bring."
permalink: /how-to-vote/
cta: stand
---
<section class="section">
<div class="wrap">
<p class="eyebrow">Parish council election · {{ site.electionDateText }}</p>
<h1>How to vote for an independent</h1>
<p class="lead">Look for <strong>Shinfield Parish Independents</strong> next to the candidate's name.</p>
{% include "partials/vote-steps.njk" %}
</div>
</section>

<section class="section section-alt" aria-labelledby="looks-h">
<div class="wrap">
<h2 id="looks-h">What it looks like on the paper</h2>
{% include "partials/ballot.njk" %}
</div>
</section>

<section class="section" aria-labelledby="many-h">
<div class="wrap">
<h2 id="many-h">You can vote for more than one person</h2>
<p>You have one vote for each seat in your ward. You can use them all. The ballot paper tells you how many.</p>
<ul class="facts ward-votes">
{%- for w in site.wardSeats %}
<li class="reveal"><span class="fact-number">{{ w.seats }}</span> <span class="fact-label">votes in {{ w.ward }}</span></li>
{%- endfor %}
</ul>
<p class="small-note">A vote only takes place in a ward if more people stand than there are seats.</p>
</div>
</section>

<section class="section section-alt" aria-labelledby="bring-h">
<div class="wrap prose">
<h2 id="bring-h">What you need</h2>

- **Photo ID.** Bring photo ID, such as a passport or driving licence. If you don't have any, you can apply for a free voter ID document.
- **To be registered.** Register to vote by {{ site.voting.registerBy | ph | safe }}.
- **A postal vote, if you want one.** Apply by {{ site.voting.postalBy | ph | safe }}.

Wokingham Borough Council runs the election. [See its parish election page]({{ site.links.wokinghamElections }}) for the official dates and your polling station.

{% if not build.isProduction %}<p><mark class="placeholder">To check against Wokingham's notice of election before this page goes live: the deadlines, the photo ID wording and the voting age.</mark></p>{% endif %}

## Why our name is on the paper

Candidates can only share a name and emblem on the ballot paper if their group registers with the Electoral Commission. {% if site.ecRegistered %}We have registered{% else %}We are registering{% endif %}, for Shinfield Parish Council elections only. We have no national party, no head office, and nobody tells us how to vote.

</div>
</section>
