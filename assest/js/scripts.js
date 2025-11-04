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




	if ($('form[name=connect]').length > 0) {
        var _form = $('form[name=connect]'),
			_getIn = ['input[name=name]', 'input[name=email]' ,'textarea[name=message]'];
		for (el in _getIn) {
			var _this = $(_getIn[el], _form);
			_this.focus(function () {
				var _this = $(this);
				_this.attr('d-p',_this.attr('placeholder'));
				_this.attr('placeholder','');
			});
			_this.blur(function () {
				var _this = $(this);
				_this.attr('placeholder',_this.attr('d-p'));
			});
		}

		_form.on('submit', function (e) {
			e.preventDefault();
			var _form = $(this);
			_getIn = ['input[name=name]', 'input[name=email]' ,'textarea[name=message]'];
            for (el in _getIn) {
                var _this = $(_getIn[el], _form),
                    error = false,
                    val = _this.val().trim();

					switch (true) {
						case val == "":
							error = "This Field Can't Be Empty";
							break;
						case val.length < 3:
							error = "This Field Can't Have Less Then 3 Charchter";
							break;
						case val.length > 250:
							error = "This Field Can't Have More Then 250 Charchter";
							break;
						case _this.attr('name') != 'email':
							if (val.match(/[^A-z\u0600-\u06FF0-9\-\(\)\&\!\+\#\.\,\ ]/) != null || val.indexOf('^') >= 0) {
								error = "You Have Unexpected Charchter In This Field";
                            }
                            break;
						case _this.attr('name') == 'email':
							if (val.indexOf('@') <= 0) {
                                error = "This Email Isn't Right";
							} else {
								var nmEmail = val.substring(0,val.indexOf('@')),
									ltEmail = val.substring(val.indexOf('@'));
                                switch (true) {
    								case val.match(/[^A-z0-9\@\.\-\_]/) != null:
    									error = "This Email Isn't Right";
									    break;
								    case val.indexOf('^') >= 0:
    									error = "This Email Isn't Right";
                                        break;
    								case val.length < 11:
    									error = "Your Email Isn't Right";
									    break;
    								case nmEmail.length < 3:
      									error = "Your Email Isn't Right";
									    break;
								    case ltEmail.length < 3:
    									error = "Your Email Isn't Right";
    									break;
    								case ltEmail.substring(ltEmail.indexOf('.')).length < 2:
    									error = "Your Email Isn't Right";
    									break;
    								case ltEmail.substring(0, ltEmail.indexOf('.')).length < 2:
									    error = "Your Email Isn't Right";
   									    break;
    								default:
    									error = false;
									break;
                                }
                            }
							break;
						default:
							error = false;
							break;
                    }
					if (error != false) {
						if ( $('small', _this.parent()).length <= 0) {
							$('<small class="col-lg-12 text-danger"></small>')
							.text(error).hide().appendTo(_this.parent());
						} else {
							$('small', _this.parent()).hide().text(error);
                        }
						$('small', _this.parent()).fadeIn();
						$('html, body').animate({
							scrollTop: $('small', _this.parent()).offset().top-300
						});
						_this.focus();
						_this.on('keyup', function () {
							$('small', _form).hide();
						});
						break;
                    }
    				if (error === false) {
    					$('p.spinner').fadeIn();
    					$('button[type=submit]', _form).attr('type', 'button');
                        var data = {
                            type:'connect',
                            name: $('input[name=name]', _form).val(),
                            email: $('input[name=email]', _form).val(),
                            message: $('textarea[name=message]', _form).val(),
                        };
    					$.ajax({
    						type:'POST',
    						url : 'http://localhost/Aiwe-courses/2%20-%20alialanzan.online/v2/assest/connect/reply.php',
    						dataType: 'json',
    						data: data,
    						async: true
                        })
    					.done(function ajaxDone(data) {
                            if (data.success != undefined) {
                                setTimeout(function () {
                                    var thanks_app = `
                                        <div id="thanks_app" class="display:none;">
                                            <h3 class="text-center">
                                                Your Message Was Submitted .. We Will Contact You Coming Soon
                                            </h3>
                                        </div>
                                    `;
                                    $(_form).slideUp().parent().html(thanks_app);
                                    $('div#thanks_app').slideDown();
                                    window.open('#thanks_contact','_self');
                                    $('html, body').animate({
                                        scrollTop: $('div#thanks_app').offset().top-300
                                    });
                                }, 2000);
                            }
                        })
    					.fail(function ajaxFailed(e) {
                            setTimeout(function () {
                                $('p.spinner').fadeOut();
                                $('button[type=button]', _form).attr('type', 'submit');
                                $('small', $('button', _form).parent()).text('Failed Connection .. Please Try Again').fadeIn();
                            }, 2000);
    					});

                        console.log(data);
                    }

            }
            return false;
        });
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
