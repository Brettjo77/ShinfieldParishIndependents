---
layout: layouts/base.njk
title: "Accessibility statement · Shinfield Parish Independents"
description: "How we make the Shinfield Parish Independents website accessible, how it was tested against WCAG 2.2 AA, known issues, and how to ask for another format."
permalink: /accessibility/
lastReviewed: "2026-12-12"
keyboardChecked: "2026-11-27"
---
<section class="section">
<div class="wrap prose">
<p class="eyebrow">Accessibility</p>
<h1>Accessibility statement</h1>

We want everyone in the parish to be able to use this website. We aim to meet the Web Content Accessibility Guidelines (WCAG) 2.2 at level AA.

## What we've done

This website:

- uses large, clear text in a typeface designed for people with low vision
- has colours checked for contrast, and never uses colour alone to show meaning
- works with a keyboard alone, with a visible focus outline
- works on small phone screens and when zoomed to 400%
- has forms with clear labels and error messages in words
- has no cookies, pop-ups or anything that moves on its own

## How we tested it

On {{ lastReviewed | longDate }} we checked every page with an automated testing tool (axe) at phone and computer screen sizes, and checked the contrast of the current colours. On {{ keyboardChecked | longDate }} we also used each page, and the sign-up form, with a keyboard only.

We have not tested the site with screen readers yet. We will test it with VoiceOver on iPhone and NVDA on Windows before the site goes live, and update this statement.

## Known issues

We don't know of any problems at the moment. If you find one, please email us at {{ site.email | ph | safe }} and we'll try to fix it.

## Getting information another way

If you need anything on this website in another format, such as large print, or you have trouble using it, email us at {{ site.email | ph | safe }} or write to us at {{ site.postalAddress | ph | safe }}, and we'll help.

This statement was last reviewed on {{ lastReviewed | longDate }}.

</div>
</section>
