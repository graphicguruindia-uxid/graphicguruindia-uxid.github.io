// WhatsApp Chat Widget
(function() {
    'use strict';
    
    var WHATSAPP_NUMBER = '919849180563';
    var WIDGET_ID = 'gg-whatsapp-widget';
    var TOGGLE_ID = 'gg-whatsapp-toggle';
    var WINDOW_ID = 'gg-whatsapp-window';
    var CLOSE_ID = 'gg-whatsapp-close';
    var FORM_ID = 'gg-whatsapp-form';
    var INPUT_ID = 'gg-whatsapp-input';
    var SEND_ID = 'gg-whatsapp-send';
    var BODY_ID = 'gg-whatsapp-body';
    var BADGE_ID = 'gg-whatsapp-badge';
    
    var isOpen = false;
    var unreadCount = 0;
    
    function initWhatsAppWidget() {
        var widget = document.getElementById(WIDGET_ID);
        var toggle = document.getElementById(TOGGLE_ID);
        var windowEl = document.getElementById(WINDOW_ID);
        var closeBtn = document.getElementById(CLOSE_ID);
        var form = document.getElementById(FORM_ID);
        var input = document.getElementById(INPUT_ID);
        var sendBtn = document.getElementById(SEND_ID);
        var body = document.getElementById(BODY_ID);
        var badge = document.getElementById(BADGE_ID);
        
        if (!widget || !toggle || !windowEl || !closeBtn || !form || !input || !sendBtn || !body) {
            return; // Widget not on this page
        }
        
        function openWindow() {
            isOpen = true;
            windowEl.hidden = false;
            toggle.setAttribute('aria-expanded', 'true');
            toggle.classList.add('gg-whatsapp-toggle-open');
            unreadCount = 0;
            updateBadge();
            input.focus();
            
            // Announce to screen readers
            announceToScreenReader('WhatsApp chat opened');
        }
        
        function closeWindow() {
            isOpen = false;
            windowEl.hidden = true;
            toggle.setAttribute('aria-expanded', 'false');
            toggle.classList.remove('gg-whatsapp-toggle-open');
            announceToScreenReader('WhatsApp chat closed');
        }
        
        function toggleWindow() {
            if (isOpen) {
                closeWindow();
            } else {
                openWindow();
            }
        }
        
        function updateBadge() {
            if (badge) {
                if (unreadCount > 0 && !isOpen) {
                    badge.textContent = unreadCount > 9 ? '9+' : unreadCount;
                    badge.style.display = 'flex';
                } else {
                    badge.style.display = 'none';
                }
            }
        }
        
        function announceToScreenReader(message) {
            var announcer = document.createElement('div');
            announcer.setAttribute('role', 'status');
            announcer.setAttribute('aria-live', 'polite');
            announcer.className = 'visually-hidden-focusable';
            announcer.textContent = message;
            document.body.appendChild(announcer);
            setTimeout(function() { document.body.removeChild(announcer); }, 1000);
        }
        
        function addMessage(text, isUser) {
            var messageEl = document.createElement('div');
            messageEl.className = 'gg-whatsapp-message' + (isUser ? ' gg-whatsapp-message-user' : ' gg-whatsapp-message-bot');
            var contentEl = document.createElement('div');
            contentEl.className = 'gg-whatsapp-message-content';
            contentEl.textContent = text;
            messageEl.appendChild(contentEl);
            body.appendChild(messageEl);
            body.scrollTop = body.scrollHeight;
            
            if (!isUser && !isOpen) {
                unreadCount++;
                updateBadge();
            }
        }
        
        function sendMessage() {
            var text = input.value.trim();
            if (!text) return;
            
            addMessage(text, true);
            input.value = '';
            
            // Open WhatsApp with pre-filled message
            var encodedText = encodeURIComponent(text);
            var whatsappUrl = 'https://wa.me/' + WHATSAPP_NUMBER + '?text=' + encodedText;
            
            // Small delay to show user message before redirect
            setTimeout(function() {
                window.open(whatsappUrl, '_blank', 'noopener');
            }, 300);
        }
        
        // Event listeners
        toggle.addEventListener('click', toggleWindow);
        closeBtn.addEventListener('click', closeWindow);
        
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            sendMessage();
        });
        
        // Handle Enter key (but allow Shift+Enter for newlines if needed later)
        input.addEventListener('keydown', function(e) {
            if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault();
                sendMessage();
            }
        });
        
        // Close on Escape key
        document.addEventListener('keydown', function(e) {
            if (e.key === 'Escape' && isOpen) {
                closeWindow();
            }
        });
        
        // Click outside to close (on mobile)
        document.addEventListener('click', function(e) {
            if (isOpen && !widget.contains(e.target)) {
                closeWindow();
            }
        });
        
        // Prevent clicks inside widget from closing it
        windowEl.addEventListener('click', function(e) {
            e.stopPropagation();
        });
        
        // Show welcome message after a delay on first visit
        var hasVisited = sessionStorage.getItem('gg-whatsapp-visited');
        if (!hasVisited) {
            sessionStorage.setItem('gg-whatsapp-visited', 'true');
            setTimeout(function() {
                if (!isOpen) {
                    unreadCount = 1;
                    updateBadge();
                    // Subtle animation to draw attention
                    toggle.classList.add('gg-whatsapp-pulse');
                    setTimeout(function() {
                        toggle.classList.remove('gg-whatsapp-pulse');
                    }, 3000);
                }
            }, 10000); // 10 seconds after page load
        }
    }
    
    // Initialize when DOM is ready
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initWhatsAppWidget);
    } else {
        initWhatsAppWidget();
    }
})();

document.getElementById('copyright-year').textContent = new Date().getFullYear();
$(function() {
    'use strict';
	
    var prefersReducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // Keep the body offset pinned to the FULL (unshrunk) header height so
    // content never jumps when .header-shrink toggles on scroll
    function syncHeaderOffset() {
        var $header = $('#header');
        var wasShrunk = $header.hasClass('header-shrink');
        $header.removeClass('header-shrink');
        $('body').css('padding-top', $header.outerHeight() + 4);
        if (wasShrunk) { $header.addClass('header-shrink'); }
    }
    syncHeaderOffset();
    $(window).resize(syncHeaderOffset);

    // Navigation smooth scrolling + active state on click
    $('.nav a').click(function(e) {
        $('#navbar-menu li').removeClass('active');
        $(this).parent().addClass('active');
        var $target = $(this.hash);
        if ($target.length) {
            var scrollTo = $target.offset().top - 80;
            if (prefersReducedMotion) {
                $('html,body').scrollTop(scrollTo);
            } else {
                $('html,body').animate({ scrollTop: scrollTo }, 500);
            }
            e.preventDefault();

            // Close the mobile menu after tapping a nav link (Bootstrap 5)
            if ($(window).width() < 768 && window.bootstrap && window.bootstrap.Collapse) {
                var menuEl = document.getElementById('navbar-menu');
                if (menuEl && menuEl.classList.contains('show')) {
                    window.bootstrap.Collapse.getOrCreateInstance(menuEl).hide();
                }
            }
        }
    });

    // Scroll to top button
    $('#scroll-top').click(function() {
        if (prefersReducedMotion) {
            $('html,body').scrollTop(0);
        } else {
            $('html,body').animate({ scrollTop: 0 }, 500);
        }
        return false;
    });



    //Filters
    $('#filters > .filter_button').click(function() {
        var thisFilter = $(this).attr('data-filter');
        $('#filters .filter_button').removeClass('filter_current');
        $(this).addClass('filter_current');
        $('.tiles .portfolio_item').show();
        $('.tiles .portfolio_item').not(thisFilter).hide();
        return false;
    });


    //form submit
    //Contact form
    $('form.contact-form').on('submit', function(e) {
        e.preventDefault();
        var $form = $(this);
        
        // Formspree honeypot check (server-side protection, client-side just ignores it)
        
        if (!$form[0].checkValidity()) {
            $form[0].reportValidity();
            return false;
        }
        var $btn = $('#sendFeedback');
        $btn.prop('disabled', true).text('Sending...');
        
        $.ajax({
            url: $form.attr('action'),
            method: "POST",
            data: $form.serialize(),
            dataType: "json",
            success: function(response) {
                $form.hide();
                $("#form-messages").removeClass('alert-danger').addClass('alert alert-success')
                    .html("Thank you! I'll get back to you within 24 hours.").show();
                $("#form-messages")[0].scrollIntoView({ behavior: "smooth", block: "center" });
            },
            error: function(xhr, status, error) {
                $("#form-messages").removeClass('alert-success').addClass('alert alert-danger')
                    .html('Your message could not be delivered at this time. Please <a href="mailto:ggindia@graphicguru.in">email us</a> or <a href="https://wa.me/919849180563">message us on WhatsApp</a> instead.').show();
                $btn.prop('disabled', false).text('Send message');
            }
        });
        return false;
    });

    // Reveal contact info (WhatsApp/Email) - protects from scrapers
    $('.gg-reveal-contact').on('click', function(e) {
        e.preventDefault();
        var $link = $(this);
        var type = $link.data('contact');
        if (type === 'whatsapp') {
            $link.replaceWith('<a href="https://wa.me/919849180563" target="_blank" rel="noopener">+91 98491 80563</a>');
        } else if (type === 'email') {
            $link.replaceWith('<a href="mailto:ggindia@graphicguru.in">ggindia@graphicguru.in</a>');
        }
    });

    // Scroll behaviour: shrink header, highlight the section in the nav, show scroll-to-top
    $(window).on('scroll', function() {
        var scrollPos = $(window).scrollTop();

        // 1. Shrink the header when scrolled down, restore it at the top
        // (body offset stays pinned to full height above, so no resync here)
        var shrink = scrollPos > 60;
        if ($('#header').hasClass('header-shrink') !== shrink) {
            $('#header').toggleClass('header-shrink', shrink);
        }

        // 2. Scrollspy - highlight the nav item matching the section in view
        if (scrollPos < 10) {
            $('#navbar-menu li').removeClass('active');
            $('#navbar-menu li:first').addClass('active');
        } else {
            var spyOffset = 100;
            $('.navbar-nav>li>a').each(function() {
                var $section = $(this.hash);
                if ($section.length && (scrollPos + spyOffset) >= $section.offset().top) {
                    $('.navbar-nav>li').removeClass('active');
                    $(this).parent().addClass('active');
                }
            });
        }

        // 3. Scroll-to-top button visibility
        if (scrollPos > 150) {
            $('#scroll-top').show();
        } else {
            $('#scroll-top').hide();
        }
    });

	function runCounter(el) {
                var target = parseInt(el.getAttribute('data-gg-count'), 10) || 0;
                if (reduceMotion || !('IntersectionObserver' in window)) {
                    el.textContent = target;
                    return;
                }
                var duration = 1600;
                var start = null;
                function step(ts) {
                    if (!start) start = ts;
                    var progress = Math.min((ts - start) / duration, 1);
                    var eased = 1 - Math.pow(1 - progress, 3);
                    el.textContent = Math.round(eased * target);
                    if (progress < 1) {
                        window.requestAnimationFrame(step);
                    }
                }
                window.requestAnimationFrame(step);
            }

            if ('IntersectionObserver' in window) {
                var seen = new WeakSet();
                var counterObserver = new IntersectionObserver(function (entries) {
                    entries.forEach(function (entry) {
                        if (entry.isIntersecting && !seen.has(entry.target)) {
                            seen.add(entry.target);
                            runCounter(entry.target);
                            counterObserver.unobserve(entry.target);
                        }
                    });
                }, { threshold: 0.4 });
                document.querySelectorAll('.gg-counter').forEach(function (el) { counterObserver.observe(el); });

                // Reveal-on-scroll for .gg-reveal blocks
                var revealObserver = new IntersectionObserver(function (entries) {
                    entries.forEach(function (entry) {
                        if (entry.isIntersecting) {
                            entry.target.classList.add('gg-in');
                            revealObserver.unobserve(entry.target);
                        }
                    });
                }, { threshold: 0.15, rootMargin: '0px 0px -40px 0px' });
                document.querySelectorAll('.gg-reveal').forEach(function (el) { revealObserver.observe(el); });
            } else {
                document.querySelectorAll('.gg-counter').forEach(function (el) { el.textContent = el.getAttribute('data-gg-count'); });
                document.querySelectorAll('.gg-reveal').forEach(function (el) { el.classList.add('gg-in'); });
            }

});
