$(document).ready(function(){
    //GNB
    $('header nav .gnb').hover(function(){
        var height_array = $(".gnb .drop_wrap").map(function () {
            return $(this).outerHeight();
        }).get();
        var max_height = Math.max.apply(Math, height_array);
        $(this).stop().animate({'height' : max_height + 50});
    },function(){
        $(this).stop().animate({'height' : 50});
    });
    //최근검색어
    $('header nav .latest_menu').hover(function(){
        $(this).addClass('active');
    },function(){
        $(this).removeClass('active');
    });
    //검색
    function searchPos(){
        var windowWD = $(window).width();
        if(windowWD > 800 && $('.search_wrap').hasClass('on') == false){
            $('.search_wrap section').stop().animate({'top' : '-100%'});
        }else if(windowWD > 800 && $('.search_wrap').hasClass('on') == true){
            $('.search_wrap section').stop().animate({'top' : 0});
        }else if(windowWD < 801 && $('.search_wrap').hasClass('on') == false){
            $('.search_wrap section').stop().animate({'right' : '-100%'});
        }else if(windowWD < 801 && $('.search_wrap').hasClass('on') == true){
            $('.search_wrap section').stop().animate({'right' : 0});
        }
    }
    $('header ul.icon_btn li a.search').click(function(){
        $('.search_wrap').fadeIn();
        $('.search_wrap').addClass('on');
        searchPos();
        return false;
    });
    $('header .search_wrap .keyword a.close').click(function(){
        $('.search_wrap').fadeOut();
        $('.search_wrap').removeClass('on');
        searchPos();
        return false;
    });
    function searchRecommendNum(){
        $('header .search_wrap .recommend .list > a').each(function(){
            var objNumber = $(this).index();
            $(this).find('i').text(objNumber + 1);
        });
        searchRecommendWrap();
    }
    searchRecommendNum();
    function searchRecommendWrap(){
        var RecommendLink = $('header .search_wrap .recommend .list > a');
        for(var i = 0; i < RecommendLink.length; i+=5) {
        RecommendLink.slice(i, i + 5).wrapAll('<div class="column"></div>');
        }
    }
    //검색어(MO)
    function moLatestSize(){
        if($(window).width() > 800){
            $('.search_wrap section article').css('height', 'auto');
            $('.search_wrap .data').css('height', 'auto');
        }else{
            var windowHT = $(window).height();
            var searchTopHT = $('.search_wrap .keyword').outerHeight();
            var moFooterHT = $('.search_wrap .menu_footer').outerHeight();
            $('.search_wrap .data').css('height', windowHT - searchTopHT - moFooterHT - 45);
            $('.search_wrap section article').css('height', windowHT);
        }
    }
    moLatestSize();
    //모바일메뉴
    $('header .top_cnt>a.mo_menu').click(function(){
        $('header .mobileGNB').stop().animate({'left' : 0});
        return false;
    });
    $('header .mobileGNB a.close').click(function(){
        $('header .mobileGNB').stop().animate({'left' : '-100%'});
        $('header .mobileGNB .menu_list li>a').removeClass('on');
        $('header .mobileGNB .drop_wrap').slideUp();
        $('html, body').animate({scrollTop: 0},0);
        return false;
    });
    function mobileMenuTags(){
        var gnbTags = $('header nav .gnb').html();
        $('header .mobileGNB .menu_wrap').html(gnbTags);
        $('header .mobileGNB .menu_wrap li > a').each(function(){
            $(this).append('<i></i>');
        });
    }
    function mobileMenuWrapSize(){
        var topSize = $('header .mobileGNB .top_ctrls').outerHeight();
        var logChkSize = $('header .mobileGNB .log_check').outerHeight();
        var bottomCntSize = $('header .mobileGNB .bottom_cnt').outerHeight();
        var widthHT = $(window).height();
        $('header .mobileGNB .menu_wrap').css({'height' : widthHT - topSize - logChkSize - bottomCntSize});
    }
    mobileMenuTags();
    mobileMenuWrapSize();
    $(window).resize(function(){
        mobileMenuWrapSize();
        moLatestSize();
        searchPos();
    });
    $('header .mobileGNB .menu_list li>a').click(function(){
        if($(this).hasClass('on')){
            $('header .mobileGNB .menu_list li>a').removeClass('on');
            $('header .mobileGNB .drop_wrap').slideUp();
        }else{
            $('header .mobileGNB .menu_list li>a').removeClass('on');
            $('header .mobileGNB .drop_wrap').slideUp();
            $(this).addClass('on');
            $(this).next('.drop_wrap').slideDown();
        }
        return false;
    });
    //Family Site
    $('footer .fam a.first, header .fam a.first').click(function(){
        var linkSize = $(this).next('.list_wrap').find('a').outerHeight();
        var linkEA = $(this).next('.list_wrap').find('a').length;
        if($(this).hasClass('active')){
            $(this).removeClass('active');
            $(this).next('.list_wrap').stop().animate({'height' : 0});
        }else {
            $(this).addClass('active');
            $(this).next('.list_wrap').stop().animate({'height' : linkSize * linkEA + 10});
        }
        return false;
    });
})