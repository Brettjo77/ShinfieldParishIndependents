---
layout: layouts/base.njk
title: "About us · Shinfield Parish Independents"
description: "Who we are, why we're standing for Shinfield Parish Council in May 2027, how we're run, and what the parish council has been getting done."
permalink: /about/
cta: advocate
---
<section class="section">
<div class="wrap prose">
<p class="eyebrow">About us</p>
<h1>Why Shinfield Parish Independents?</h1>

Shinfield Parish Council has been getting things done, from a 58-year lease at High Copse to a cycling and BMX area at the Manor. Most of its councillors were elected without a party label. We want that kind of work to carry on after May 2027, on a council that isn't run by one party. So we're putting forward local candidates in every ward.

Shinfield Parish Independents is open to anyone who lives, works or studies in the parish and shares our aims. We're not tied to any national party and we don't tell our councillors how to vote. What links us is simple: parish before party, getting things done, and straight answers about what the parish council can and can't do.

{% if site.ecRegistered %}We're registered with the Electoral Commission as a local political party, for Shinfield Parish Council elections only.{% else %}We're registering with the Electoral Commission as a local political party, for Shinfield Parish Council elections only.{% endif %} It's the only legal way for independent candidates to share a name and emblem on the ballot paper. We're not tied to any national party.

## Teamwork, not party lines

It doesn't matter how you vote in borough or general elections. Parish work doesn't split along party lines. It's leases, pitches, play areas and planning comments, and it's about getting them done. That needs councillors who'll do the homework, work with whoever else is elected, and make their own call on what's right for the parish.

</div>
</section>

<section class="section section-alt">
<div class="wrap prose">
<h2 id="record">What the parish council has been getting done</h2>

11 of Shinfield Parish Council's 15 current councillors were elected without a party label. Here's some of what the council and its committees have been working on. These are the council's decisions and the council's work, not ours. We show them because they're what a parish council can do when its members work together rather than along party lines, and we want that to carry on.

<ol class="record">
{%- for item in achievements | published %}
<li class="record-item">
<h3>{{ item.title }}</h3>
<p>{{ item.text }}</p>
<p class="record-status"><strong>Status:</strong> {{ item.statusText | ph | safe }}</p>
<p class="record-source">Source: {{ item.source }}. Last checked {{ item.lastChecked | longDate }}.</p>
</li>
{%- endfor %}
</ol>
<p class="small-note">These were decisions of Shinfield Parish Council and its committees. Current councillors are not part of Shinfield Parish Independents unless they say so, and nothing here means they support us. This site is not run by or connected with the parish council.</p>
</div>
</section>

<section class="section" aria-labelledby="statement">
<div class="wrap prose">
<h2 id="statement">Our founding statement</h2>

**Local people, local decisions, no party whip.**

Shinfield Parish Council looks after the things residents use every day: sports pitches and pavilions, play areas, open spaces, allotments, community buildings, and the parish's voice on planning. In {{ site.figures.preceptYear }} it raised about {{ site.figures.precept }} through the parish part of council tax, which households in the parish pay.

None of that is left or right. Padel courts, a cycling area for young people or a long lease that secures a sports ground don't belong to any national party. Parish decisions should be made by residents answering to residents, not to a party line set somewhere else. We're not against any party. Some councillors from parties is fine. We just don't want the council run by one party. We're for Shinfield parish.

We stand for the parish council only. We won't stand for Wokingham Borough Council or Parliament.

We deliberately don't publish a long list of policy positions, because a free vote means each councillor makes up their own mind. Our manifesto will set out a few shared priorities, taken from what residents tell us in our survey.

## How we are run

Our draft rules will be agreed at our founding meeting. In short, they say that:

- **Membership is free** and open to anyone who lives, works or studies in the parish and supports the founding statement. Members can't belong to another registered party.
- **A committee of 4 to 10 members** runs the group. It includes a chair, secretary and treasurer. Members elect them every year at an annual general meeting, which every member can come to.
- **No whip.** Nobody in the group, no rule and no meeting can tell a councillor how to vote. Councillors follow the parish council's Code of Conduct, which always comes first.
- **Candidates are chosen fairly.** Members apply, a panel of at least three committee members talks with them, and the committee approves candidates by majority.
- **Open money.** Our money is in a bank account in the group's name. Every payment needs 2 people to sign it off, and they can't be related. We'll publish where larger donations come from, and we won't take money from any national party.
- **Unpaid.** Nobody is paid. Reasonable expenses are repaid against receipts.

</div>
</section>

<section class="section section-alt" aria-labelledby="questions">
<div class="wrap prose">
<h2 id="questions">Questions people ask</h2>
<div class="faq">
<details>
<summary>Aren't you just another party?</summary>
<p>No. We're not linked to any national party, and there is no whip. The law only lets a group of candidates share a name and emblem on the ballot paper if the group registers with the Electoral Commission as a party. So {% if site.ecRegistered %}we have registered{% else %}we are registering{% endif %}, but only for Shinfield Parish Council elections. It's the paperwork that puts our name on the ballot. We're not tied to any national party, and nobody tells our councillors how to vote.</p>
</details>
<details>
<summary>Will someone tell your councillors how to vote?</summary>
<p>No. Every councillor elected for Shinfield Parish Independents votes the way they think is right for the parish. We share a name and three simple principles, not a party line.</p>
</details>
<details>
<summary>Are you against the political parties?</summary>
<p>No. People from any party can make good parish councillors, and some of today's councillors belong to a party. We just think the council works best when it isn't run by one party. That's when independents have been able to get things done.</p>
</details>
<details>
<summary>Do I have to give up my own politics to join or help?</summary>
<p>No. How you vote in borough or general elections is your business, and we'll never ask.</p>
</details>
<details>
<summary>Are you part of the parish council?</summary>
<p>No. We're a separate group of local people, and we don't speak for the council. For Shinfield Parish Council itself, go to the <a href="{{ site.links.parishCouncil }}">Shinfield Parish Council website</a>.</p>
</details>
<details>
<summary>What can a parish councillor actually change?</summary>
<p>More than most people think, and less than some promise. Read <a href="/what-a-councillor-does/">what a parish councillor does</a>, including what the parish council can't do.</p>
</details>
<details>
<summary>How do I vote for you?</summary>
<p>On {{ site.electionDateText }}, look for Shinfield Parish Independents next to candidates' names on your ballot paper{% if not site.ecRegistered %}, once our registration is confirmed{% endif %}.</p>
</details>
</div>
</div>
</section>

<section class="section">
<div class="wrap prose">
<h2>Who started it</h2>

Shinfield Parish Independents was started by {{ site.founder.name }}, a long-time resident. He joined the parish council in 2025 with no background in local government, and now chairs its Facilities Committee. As Facilities Committee chair, he has worked with the council on its Facilities projects. He started this group as a resident, not on behalf of the council.

<figure class="pull-quote">
<blockquote><p>“It's been rewarding, demanding and worthwhile.”</p></blockquote>
<figcaption>{{ site.founder.name }}, {{ site.founder.role }}, speaking for himself</figcaption>
</figure>

<h2>Who else is involved</h2>
{%- set people = people | consented %}
{%- if people.length %}
<ul class="people">
{%- for person in people %}
<li class="person">{% if person.photo %}<img src="{{ person.photo }}" alt="" width="96" height="96">{% endif %}<h3>{{ person.name }}</h3><p class="person-ward">{{ person.ward }}</p><p>{{ person.line }}</p></li>
{%- endfor %}
</ul>
{%- else %}
<p>We'll add the steering group here after our launch meeting, once each person has agreed. Want to be one of them? <a href="/stand-with-us/?role=join#signup">Tell us you'd like to help</a>.</p>
{%- endif %}
</div>
</section>
