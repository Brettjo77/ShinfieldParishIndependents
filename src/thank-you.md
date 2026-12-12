---
layout: layouts/base.njk
title: "Thank you · Shinfield Parish Independents"
description: "Thank you for putting your name forward to Shinfield Parish Independents. We will be in touch, and you can ask us to delete your details at any time."
permalink: /thank-you/
noindex: true
sitemap: false
---
<section class="section">
<div class="wrap prose">
<h1>Thanks, we've got your details</h1>
<p>Someone from Shinfield Parish Independents will email you. If you said you might stand, we'll suggest a time for an informal chat.</p>
<p>You can ask us to delete your details at any time. Email {% if site.email | isPh %}{{ site.email | ph | safe }}{% else %}<a href="mailto:{{ site.email }}">{{ site.email }}</a>{% endif %}.</p>
<p>While you wait, <a href="/what-a-councillor-does/">find out what a parish councillor does</a>.</p>
<p><a href="/">Back to the home page</a></p>
</div>
</section>
