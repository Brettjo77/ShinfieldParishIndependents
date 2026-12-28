---
layout: layouts/base.njk
title: "Who we are · Shinfield Parish Independents"
description: "Who we are, why we're standing for Shinfield Parish Council in May 2027, how we're run, and what the parish council has been getting done."
permalink: /about/
cta: vote
---
<section class="section">
<div class="wrap prose">
<p class="eyebrow">Who we are</p>
<h1>Your neighbours, standing for the parish</h1>

Shinfield Parish Council has been getting things done. 11 of its 15 councillors have no party label. We want that kind of work to carry on after May 2027, with councillors who answer to residents and not to a national party. So we're putting forward local candidates in every ward.

Shinfield Parish Independents is open to anyone who lives, works or studies in the parish and shares our aims. We're not tied to any national party and we don't tell our councillors how to vote. What links us is simple: parish before party, getting things done, and straight answers about what the parish council can and can't do.

{% if site.ecRegistered %}We're registered with the Electoral Commission as a local political party, for Shinfield Parish Council elections only.{% else %}We're registering with the Electoral Commission as a local political party, for Shinfield Parish Council elections only.{% endif %} Registering protects our name and lets our candidates share one emblem on the ballot paper. We're not tied to any national party.

## Teamwork, not party lines

It doesn't matter how you vote in borough or general elections. Parish work doesn't split along party lines. It's leases, pitches, play areas and planning comments, and it's about getting them done. That needs councillors who'll do the homework, work with whoever else is elected, and make their own call on what's right for the parish.

</div>
</section>

<section class="section" aria-labelledby="whynow-h">
<div class="wrap prose">
<h2 id="whynow-h">Why now</h2>

National parties are now standing candidates for parish council seats here. Four seats have gone to a national party since December 2025. That is their right, and we'll work with whoever is elected.

But we think it's the wrong way round. The parish council looks after pitches, play areas and halls. It should be run by local people who care about where we live, not by party politics.

{% if not build.isProduction %}<p><mark class="placeholder">For Brett: you were asked to stand for a national party and said no. If you are happy to say so, a line such as "One of us was asked to stand for a national party. He said no, and started this instead." would go here. Saying the parties "have been told" to recruit needs something we can show, such as a letter or a public statement.</mark></p>{% endif %}

</div>
</section>

<section class="section section-alt" aria-labelledby="people-h">
<div class="wrap">
<h2 id="people-h">The people</h2>
{% set peopleFull = true %}
{% include "partials/people.njk" %}
<p><a href="/local-work/">See what's been done, and who did what</a></p>
</div>
</section>

<section class="section" aria-labelledby="statement">
<div class="wrap prose">
<h2 id="statement">Our founding statement</h2>

**Local people, local decisions, no party whip.**

Shinfield Parish Council looks after the things residents use every day: sports pitches and pavilions, play areas, open spaces, allotments, community buildings, and the parish's voice on planning. In {{ site.figures.preceptYear }} it raised about {{ site.figures.precept }} through the parish part of council tax, which households in the parish pay.

None of that is left or right. Padel courts, a cycling area for young people or a long lease that secures a sports ground don't belong to any national party. Parish decisions should be made by residents answering to residents, not to a party line set somewhere else. We're not against any party, and councillors from parties are welcome colleagues. We're for Shinfield parish.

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
<p>On paper, yes. Candidates can only share a name and emblem on the ballot paper if their group registers with the Electoral Commission as a party. So {% if site.ecRegistered %}we have registered{% else %}we are registering{% endif %}, for Shinfield Parish Council elections only. What we don't have is a national party, a head office or a party line. Nobody tells our councillors how to vote.</p>
</details>
<details>
<summary>Will someone tell your councillors how to vote?</summary>
<p>No. Every councillor elected for Shinfield Parish Independents votes the way they think is right for the parish. We share a name and three simple principles, not a party line.</p>
</details>
<details>
<summary>Are you against the political parties?</summary>
<p>No. People from any party can make good parish councillors, and some of today's councillors belong to a party. We'll work with whoever is elected. We just think parish decisions should answer to residents, not to a national party.</p>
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
<p>On {{ site.electionDateText }}, look for Shinfield Parish Independents next to candidates' names on your ballot paper{% if not site.ecRegistered %}, once our registration is confirmed{% endif %}. <a href="/how-to-vote/">See how to vote, step by step</a>.</p>
</details>
</div>
</div>
</section>

<section class="section">
<div class="wrap prose">
<h2>Who started it</h2>

Shinfield Parish Independents was started by {{ site.founder.name }}, a long-time resident. He joined the parish council in November 2023 with no background in local government, and now chairs its Facilities Committee. He started this group as a resident, not on behalf of the council.

</div>
</section>
