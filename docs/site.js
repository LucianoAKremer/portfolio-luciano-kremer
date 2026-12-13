"use strict";
const filters=document.querySelector('.filters');
if(filters){filters.hidden=false;const buttons=[...filters.querySelectorAll('button')];const cards=[...document.querySelectorAll('.project')];buttons.forEach(button=>button.addEventListener('click',()=>{buttons.forEach(b=>b.setAttribute('aria-pressed',String(b===button)));cards.forEach(card=>{card.hidden=button.dataset.filter!=='all'&&card.dataset.type!==button.dataset.filter;});}));}
