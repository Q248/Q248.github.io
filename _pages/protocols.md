---
layout: page
title: Protocols
permalink: /protocols/
description: Protocols I use and share. Click a name to read it, or the PDF icon to download.
nav: true
nav_order: 3.5
---

<ul class="qy-protocols">
{%- assign protos = site.data.protocols | sort_natural: "title" -%}
{%- for p in protos -%}
<li>
<div class="qy-protocol-text">
<a class="qy-protocol-title" href="{{ p.page | relative_url }}" target="_blank" rel="noopener">{{ p.title }}</a>
{%- if p.description -%}<div class="qy-protocol-desc">{{ p.description }}</div>{%- endif -%}
</div>
{%- if p.pdf -%}<a class="qy-protocol-pdf" href="{{ p.pdf | relative_url }}" download title="Download PDF"><i class="fa-solid fa-file-pdf"></i></a>{%- endif -%}
</li>
{%- endfor -%}
</ul>

## Antibodies

<ul class="qy-protocols">
<li>
<div class="qy-protocol-text">
<a class="qy-protocol-title" href="{{ '/protocols/antibodies/' | relative_url }}" target="_blank" rel="noopener">Antibodies tested in our lab</a>
<div class="qy-protocol-desc">Primary and secondary antibodies, with supplier and tested dilutions</div>
</div>
<a class="qy-protocol-pdf" href="{{ '/assets/xlsx/antibodies.xlsx' | relative_url }}" download title="Download Excel"><i class="fa-solid fa-file-excel"></i></a>
</li>
</ul>