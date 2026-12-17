/* script.js - all the JavaScript of the site, in one file.
   Each part runs only on the page that has its elements:
   1) Home: slider (faculty video + latest news), changes every 10 seconds
   2) Latest News: search box for the news cards
   3) Mid-Term / Final pages: search for a course (day and time) */
(function () {
  'use strict';

  /* ===== 1) HOME SLIDER ===== */
  var slider = document.getElementById('news-slider');
  if (slider) {
    var slides = slider.querySelectorAll('.slide');
    var dots = slider.querySelector('.slider-dots');
    var videoSlide = slider.querySelector('.slide-video');
    var video = videoSlide.querySelector('video');
    var DELAY = 10000; // 10 seconds
    var current = 0, timer = null, hover = false;

    var isPlaying = function () { return !video.paused && !video.ended; };
    function stopVideo() {
      video.pause(); video.controls = false; video.muted = true;
      videoSlide.classList.remove('playing');
    }
    function show(n) {
      current = (n + slides.length) % slides.length;
      slides.forEach(function (s, k) {
        s.classList.toggle('active', k === current);
        s.setAttribute('aria-hidden', k === current ? 'false' : 'true');
        Array.prototype.forEach.call(s.querySelectorAll('a,button'), function (el) { el.tabIndex = k === current ? 0 : -1; });
      });
      Array.prototype.forEach.call(dots.children, function (d, k) { d.classList.toggle('active', k === current); });
      if (current !== 0) stopVideo();
    }
    function restart() {
      clearInterval(timer);
      timer = setInterval(function () { if (!hover && !isPlaying()) show(current + 1); }, DELAY);
    }

    slides.forEach(function (s, n) {
      var b = document.createElement('button');
      b.type = 'button';
      b.setAttribute('aria-label', 'Go to slide ' + (n + 1));
      b.addEventListener('click', function () { show(n); restart(); });
      dots.appendChild(b);
    });
    slider.querySelector('.prev').addEventListener('click', function () { show(current - 1); restart(); });
    slider.querySelector('.next').addEventListener('click', function () { show(current + 1); restart(); });
    slider.addEventListener('mouseenter', function () { hover = true; });
    slider.addEventListener('mouseleave', function () { hover = false; });
    // the first slide shows a preview of the video; the button starts it with sound
    videoSlide.querySelector('.play-btn').addEventListener('click', function () {
      videoSlide.classList.add('playing');
      video.controls = true; video.muted = false;
      var p = video.play();
      if (p && p.catch) p.catch(function () {});
    });

    show(0);
    restart();
  }

  /* ===== 2) LATEST NEWS SEARCH ===== */
  var newsBox = document.getElementById('news-search');
  if (newsBox) {
    var list = document.querySelector('main.news');
    var cards = Array.prototype.slice.call(list.querySelectorAll('.card'));
    var info = document.getElementById('news-count');
    var none = document.getElementById('news-none');
    cards.forEach(function (c, n) {
      c._order = n;
      
    });
    // "exams" also finds "exam": we compare the words without a final "s"
    var stem = function (w) { return w.replace(/s$/, ''); };

    newsBox.addEventListener('input', function () {
      var words = newsBox.value.toLowerCase().split(/\s+/).filter(Boolean).map(stem);
      var shown = [];
      cards.forEach(function (c) {
        c._text = (c.textContent + ' ' + (c.getAttribute('data-keywords') || '')).toLowerCase();
        c._score = words.filter(function (w) { return c._text.indexOf(w) > -1; }).length;
        c.hidden = words.length > 0 && c._score === 0;
        if (!c.hidden) shown.push(c);
      });
      // best matches first; with an empty box we go back to the normal order
      shown.sort(function (a, b) { return words.length ? b._score - a._score || a._order - b._order : a._order - b._order; });
      shown.forEach(function (c) { list.appendChild(c); });
      list.appendChild(none);
      none.hidden = shown.length > 0;
      info.textContent = words.length ? shown.length + (shown.length === 1 ? ' result' : ' results') + ' for "' + newsBox.value.trim() + '"' : '';
    });
  }

  /* ===== 3) EXAM TABLES: FIND A COURSE ===== */
  var examBox = document.getElementById('exam-q');
  if (examBox) {
    var out = document.getElementById('exam-results');
    var tables = document.querySelector('.tabs'); // the big table
    var courses = [];
    // we read the courses from the "Day by Day" tables
    document.querySelectorAll('.day-panel').forEach(function (panel) {
      var day = panel.querySelector('h3').textContent.replace(/\s+/g, ' ').trim();
      var time = '', slot = '';
      panel.querySelectorAll('tbody tr').forEach(function (row) {
        var td = row.querySelectorAll('td');
        if (td.length >= 4) { time = td[0].textContent.trim(); slot = td[1].textContent.trim(); }
        var code = td[td.length - 2].textContent.trim();
        var title = td[td.length - 1].textContent.trim();
        courses.push({ code: code, title: title, day: day, time: time, slot: slot, text: (code + ' ' + title).toLowerCase() });
      });
    });
    var add = function (parent, tag, text, cls) {
      var e = document.createElement(tag);
      e.textContent = text;
      if (cls) e.className = cls;
      parent.appendChild(e);
      return e;
    };

    examBox.addEventListener('input', function () {
      var words = examBox.value.toLowerCase().split(/\s+/).filter(Boolean);
      out.textContent = '';
      tables.hidden = words.length > 0; // while searching, only the related courses are shown
      if (!words.length) return;
      var hits = courses.filter(function (c) {
        var tight = c.text.replace(/\s+/g, ''); // so "int421" also finds "INT 421"
        return words.every(function (w) { return c.text.indexOf(w) > -1 || tight.indexOf(w) > -1; });
      }).slice(0, 30);
      if (!hits.length) { add(out, 'p', 'No course found. Try another word or the course code.', 'search-info'); return; }
      hits.forEach(function (c) {
        var box = add(out, 'div', '', 'exam-hit');
        add(box, 'strong', c.code);
        add(box, 'span', c.title);
        add(box, 'p', c.day + '  ·  ' + c.time + '  ·  Slot ' + c.slot);
      });
    });
  }
})();
