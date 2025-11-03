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



	var _canvas = $('.canvas-container'); 
	if (_canvas.length > 0) {
        (function spanStartUp () {
			let _canvas = $('div.canvas-play', $('.canvas-container'));	
			if ($('span.canvas-intro', ).length <= 0) {
				for (var i=0; i<=6; i+=1) {
					var _span = $('<span></span>').addClass('canvas-intro');
					$(_span).appendTo(_canvas);
                }
            }
			var canvasColors = function canvasColors() {
				_canvas = $('div.canvas-play', $('.canvas-container'));	
				var _colors = ['#685BFF', '#FFBC5B', '#5BFF7C', '#5090E8', '#916BFF', '#E88D50'];
                _colors = shuffleArray(_colors);
				var v = 0; 
				function return_color(e,c) {
					$($('i', $('div.canvas-background', _canvas.parent()))[e]).css({"color":c});
				}
				if ($('span.canvas-intro', _canvas).length > 0) {
                    for (var a=0; a<=_colors.length-1; a+=1) {
                        $($('span.canvas-intro', _canvas)[a]).css({"background-color":_colors[a]});
						if (a > 2) {
							return_color(v,_colors[a]);
							v+=1;
                        }
					}

					if (v > 0) {
						setTimeout(function () {
							return_color(0,_colors[0]);
							return_color(1,_colors[1]);
							return_color(2,_colors[2]);
						}, 5000);
                    }

                }
            }

            setTimeout(function () {
                canvasColors();
                setInterval(canvasColors, 9000);
            }, 1000);
        }());
    }

});














function shuffleArray(array) {
  let currentIndex = array.length;
  let randomIndex;

  // While there remain elements to shuffle.
  while (currentIndex !== 0) {
    // Pick a remaining element.
    randomIndex = Math.floor(Math.random() * currentIndex);
    currentIndex--;

    // And swap it with the current element.
    [array[currentIndex], array[randomIndex]] = [
      array[randomIndex],
      array[currentIndex],
    ];
  }

  return array;
}
