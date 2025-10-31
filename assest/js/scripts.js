$(function () {
    if($('.name_play').length > 0){
        setInterval(function () {
            if($('.name_play').attr('style') != "") {
                $('.name_play').attr('style','');
            } else {
                $('.name_play').css('animation','none');
            }
        }, 10000);
    }
});