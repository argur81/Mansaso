$(document).ready(function(){
    //메인배너
    function topBannerSider(){
        var mainTopBanner = new Swiper('.main_ban .slider', {
            slidesPerView: 1,
            slidesPerGroup: 1,
            autoplay: {
                delay: 5000,
            },
            loop: true,
            loopedSlides: 1,
            on: {
                slideChange : function() {
                    topBannerCountNum();
                    $('.main_ban .ctrl .btn a').trigger( "click" );
                },
            },
            navigation: {
                nextEl: '.ctrl .btn .next',
                prevEl: '.ctrl .btn .prev',
            },
            pagination: {
                el: ".page .num",
                clickable: false,
                type: 'custom',
                renderCustom: function (mainTopBanner, current, total) {
                    return '<span class="current">'+current+'</span>'+ '<span class="mark"></span>' + '<span class="total">'+total+'</span>'; 
                }
            },
        });
        var objTotal = $('.main_ban .slider .num .total').text();
        var objNow = $('.main_ban .slider .num .current').text();
        var barSizePer = 100 / objTotal
        var barSize = barSizePer * objNow
        $('.main_ban .slider .progress span').css({'width' : barSize + '%'});
    }
    topBannerSider();
    function topBannerCountNum(){
        var currentCount = $('.main_ban .slider .num .current').text();
        var totalCount = $('.main_ban .slider .num .total').text();
        if(currentCount < 10) {
            $('.main_ban .slider .num .current').text('0' + currentCount);
        };
        if(totalCount < 10) {
            $('.main_ban .slider .num .total').text('0' + totalCount);
        }
    }
    topBannerCountNum();
    $('.main_ban .ctrl .btn a').click(function(){
        var objParents = $(this).parents('.slider');
        var objTotal = objParents.find('.num .total').text();
        var objNow = objParents.find('.num .current').text();
        var barSizePer = 100 / objTotal
        var barSize = barSizePer * objNow
        objParents.find('.progress span').css({'width' : barSize + '%'});
    });
    function topBannerImg(){
        $('.main_ban .slider .swiper-slide').each(function(){
            var windowWD = $(window).width();
            var objIMGpc = $(this).find('img.pc').attr('src');
            var objIMGmo = $(this).find('img.mo').attr('src');
            if (windowWD <= 800) {
                $(this).css('background-image' , 'url('+objIMGmo+')')
            }else{
                $(this).css('background-image' , 'url('+objIMGpc+')')
            }
        });
    }
    topBannerImg();
    $(window).resize(function(){
        topBannerImg();
    });
    //추천&노하우 강의 슬라이더 공통
    $('.slider_area .slider_list .like').click(function(){
        $(this).toggleClass('check');
        return false;
    });
    $('.slider_area .slider_list .slider').each(function(){
        var eduCommSilder = new Swiper(this, {
            slidesPerView: 2,
            slidesPerGroup: 2,
            spaceBetween: 33,
            allowTouchMove: false,
            on: {
                slideChange : function() {
                    $('.slider_area .ban_btn').trigger( "click" );
                },
            },
            breakpoints: {
                801: {
                    slidesPerView: 3,
                    slidesPerGroup: 1,
                    spaceBetween: 20,
                    allowTouchMove: true,
                },
            },
            navigation: {
                nextEl: '.page .next',
                prevEl: '.page .prev',
            },
            pagination: {
                el: ".page .num",
                clickable: false,
                type: 'fraction',
            },
        });
        var objTotal = $(this).find('.swiper-pagination-total').text();
        var objNow = $(this).find('.swiper-pagination-current').text();
        var barSizePer = 100 / objTotal
        var barSize = barSizePer * objNow
        $(this).find('.progress span').css({'width' : barSize + '%'});
        var objEA = $(this).find('.swiper-slide').length;
        if(objEA <= 3) {
            $(this).find('.ctrl').remove()
        }
    });
    $('.slider_area .ban_btn').click(function(){
        var objParents = $(this).parents('.slider');
        var objTotal = objParents.find('.swiper-pagination-total').text();
        var objNow = objParents.find('.swiper-pagination-current').text();
        var barSizePer = 100 / objTotal
        var barSize = barSizePer * objNow
        objParents.find('.progress span').css({'width' : barSize + '%'});
    });
    //추천강의 탭
    $('.slider_area .tab_menu a').click(function(){
        $('.recommend_edu .tab_menu a').removeClass('on');
        $(this).addClass('on');
        $('.recommend_edu .slider_list .slider').hide();
        $($(this).attr('href')).show();
        return false;
    });
    //신청 가능한 지원 사업
    function applBizSilder() {
        var bizSlider = new Swiper('.appl_biz .slider', {
            slidesPerView: 1,
            slidesPerGroup: 1,
            spaceBetween: 0,
            slidesPerColumnFill: 'row',
            allowTouchMove: false,
            breakpoints: {
                801: {
                    slidesPerView: 3,
                    slidesPerGroup: 1,
                    spaceBetween: 20,
                    allowTouchMove: true,
                },
            },
            navigation: {
                nextEl: '.appl_biz .btns .next',
                prevEl: '.appl_biz .btns .prev',
            },
        });
    }
    applBizSilder();
    $('.appl_biz .slider_list .like').click(function(){
        $(this).toggleClass('check');
        return false;
    });
    //이벤트
    function eventSlider(){
        var eventSlider = new Swiper('.event .slider', {
            slidesPerView: 1,
            slidesPerGroup: 1,
            spaceBetween: 20,
            on: {
                slideChange : function() {
                    eventCountNum();
                },
            },
            breakpoints: {
                801: {
                    slidesPerView: 2,
                    slidesPerGroup: 1,
                    spaceBetween: 0,
                },
            },
            navigation: {
                nextEl: '.event .btns .next',
                prevEl: '.event .btns .prev',
            },
            pagination: {
                el: ".event .ctrl .num",
                clickable: false,
                type: 'fraction',
            },
        });
        var eventBannerEA = $('.event .slider .swiper-slide').length;
        if (eventBannerEA <= 2) {
            $('.event .btns').remove();
        }
    }
    eventSlider();
    function eventCountNum(){
        var currentCount = $('.event .num .swiper-pagination-current').text();
        var totalCount = $('.event .num .swiper-pagination-total').text();
        if(currentCount < 10) {
            $('.event .num .swiper-pagination-current').text('0' + currentCount);
        };
        if(totalCount < 10) {
            $('.event .num .swiper-pagination-total').text('0' + totalCount);
        }
    }
    eventCountNum();
})