---
layout: layouts/base.njk
title: "How to vote · Shinfield Parish Independents"
description: "How to vote for an independent on Thursday 6 May 2027: the name to look for on the ballot paper, how to vote by post, and what to bring."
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

<section class="section" aria-labelledby="post-h">
<div class="wrap">
<h2 id="post-h">Vote by post, from home</h2>
<p class="lead">Busy on 6 May, away, or find it hard to get out? You can vote by post. Anyone can ask for a postal vote. You don&rsquo;t need a reason.</p>
<ol class="cards cards-4 post-steps">
<li class="card reveal"><h3>1. Apply</h3><p>Apply by <strong>{{ site.voting.postalBy }}</strong>. It takes about five minutes. <a href="https://www.gov.uk/apply-postal-vote">Apply for a postal vote on GOV.UK</a></p></li>
<li class="card reveal"><h3>2. Wait for your pack</h3><p>Wokingham Borough Council posts the packs. We expect them from mid-April 2027.</p></li>
<li class="card reveal"><h3>3. Vote</h3><p>Look for <strong>Shinfield Parish Independents</strong>. Put a cross by each person you choose. Follow the steps in the pack.</p></li>
<li class="card reveal"><h3>4. Send it back early</h3><p>Post it in good time. It must arrive by 10pm on {{ site.electionDateText }}.</p></li>
</ol>
<p><strong>Had a postal vote before?</strong> Postal votes now run out after about three years, so check yours is still in place. If you are not sure, apply again or ask Wokingham Borough Council.</p>
<p class="small-note">Left it late? You can hand your pack in at your polling station on polling day, or at the council offices. You will be asked to fill in a short form.</p>
{% if not build.isProduction %}<p><mark class="placeholder">To confirm with Wokingham: the date packs go out in 2027. In 2026 they went out three weeks before polling day.</mark></p>{% endif %}
</div>
</section>

<section class="section section-alt" aria-labelledby="many-h">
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

<section class="section" aria-labelledby="bring-h">
<div class="wrap prose">
<h2 id="bring-h">What you need</h2>

- **Photo ID.** Bring photo ID, such as a passport or driving licence. If you don't have any, you can apply for a free voter ID document.
- **You don't need to be British.** Irish and Commonwealth citizens who live here can vote in this election, if they have permission to be in the UK or don't need it. That includes citizens of India, Pakistan, Nigeria and more than 50 other countries. Many EU citizens can vote too. [Check and register on GOV.UK](https://www.gov.uk/register-to-vote)
- **To be registered.** Register to vote by {{ site.voting.registerBy | ph | safe }}.
- **A postal vote, if you want one.** Apply by {{ site.voting.postalBy | ph | safe }}. [How to vote by post](#post-h)

Wokingham Borough Council runs the election. [See its parish election page]({{ site.links.wokinghamElections }}) for the official dates and your polling station.

{% if not build.isProduction %}<p><mark class="placeholder">To check against Wokingham's notice of election before this page goes live: the deadlines, the photo ID wording and the voting age.</mark></p>{% endif %}

## Why our name is on the paper

Registering with the Electoral Commission protects our name and lets our candidates share one emblem on the ballot paper. {% if site.ecRegistered %}We have registered{% else %}We are registering{% endif %} as a "minor party", which can only stand in parish council elections. We have no national party, no head office, and nobody tells us how to vote.

</div>
</section>
