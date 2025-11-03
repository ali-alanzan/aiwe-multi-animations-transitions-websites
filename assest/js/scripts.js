$(document).ready(function () {
    if($('.name_play').length > 0){
        setInterval(function () {
            if($('.name_play').attr('style') != "") {
                $('.name_play').attr('style','');
            } else {
                $('.name_play').css('animation','none');
            }
        }, 10000);
    }


    if ( $('div.works-table-plays').length > 0) {
        setTimeout(function () {
            var spanPlayColorsFn = function spanPlayColors() {
                var	_father = $('div.works-table-plays');
                if ($('span', _father).length > 0) {
                    for (var i=0;i<=$("span", _father).length-1; i+=1) {
                        var _selectSpan = $('span', _father)[i];
                            if ($('span', _selectSpan).length > 0) {
                                for (var a=1; a <= $('span', _selectSpan).length; a+=1) { 	
                                    var _spanRow = $($('span', _selectSpan)[a-1]),
                                        _spanClassDefined = 'span_spl-'+a;
                                    $(_spanRow).addClass(_spanClassDefined);

                                    function spanGoColors(_spanClassDefined) {
    				 					$('span.'+_spanClassDefined).text(Math.floor(Math.random() * 4));
                                        setTimeout(function () {
                                            var o =0;
                                            switch (true) {
                                                case _spanClassDefined.match(/2/g) > 0:
                                                    o = 1;					 							
                                                    break;
                                                case _spanClassDefined.match(/4/g) > 0:
                                                    o = 2;						
                                                    break;
                                                default:
                                                    o = Math.floor(Math.random() * 5);
                                                    break;
                                            }
                    					    var _colors = ['#00CC50', '#267F49', '#00547F', '#26617F', '#007F32'];
                                            var rand_s = Math.floor(Math.random() * o);
    					 					$('span.'+_spanClassDefined).text(rand_s).css({'color':_colors[o]});
				 					    }, a*1000);

                                    }

                                    var setFn = spanGoColors(_spanClassDefined);
                                    var setTimeFn = setTimeout(setFn, Math.floor(a*1000));
                                }
                            }

                    } 
                }
            }

            spanPlayColorsFn();
            setInterval(spanPlayColorsFn, 7000);
        }, 500);
    }
});


