$(document).ready(function(){
    //홍보(리스트)
    $('.promotion .tab a').click(function(){
        $('.promotion .tab a').removeClass('on');
        $(this).addClass('on');
        return false;
    })    
    //이벤트(리스트)
    function eventList(){
        var total = $('.sub.event .list li').length;
        $('.sub.event .total i').text(total);
    }
    eventList();
    function eventTitleSize(){
        $('.sub.event .list li').each(function () {
            var infoWD = $('.sub.event .info').outerWidth();
            var linkWD = $('.sub.event .info .link').outerWidth();
            if ($(this).find('.info a').hasClass('link') == false) {
                $(this).find('.info .tit').css('width', '100%');
            } else {
                $(this).find('.info .tit').css('width', infoWD - linkWD);
            }
        })
    }
    eventTitleSize();
    $(window).resize(function(){
        eventTitleSize();
    })
    //홍보,이벤트(상세)
    var swiper = new Swiper(".boardSlider", {
        slidesPerView:1,
        slidesPerGroup:1,
        navigation: {
          nextEl: ".boardSlider .next",
          prevEl: ".boardSlider .prev"
        },
        breakpoints:{
            801:{
                slidesPerView:3,
                slidesPerGroup:3,
            }
        }
      });
})