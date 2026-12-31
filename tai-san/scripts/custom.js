jQuery(document).ready(function ($) {
	function handleAjaxPage() {
		if ($('body.category').length) {
			$('.tabslet-primary li a').on('click', function (e) {
				e.preventDefault();
				const url = $(this).attr('href');
				if (!url) return;
				$(this).parent().siblings().removeClass('active');
				$(this).parent().addClass('active');
				$.ajax({
					url: url,
					type: 'GET',
					success: function (response) {
						$('.wp-pagination').remove();
						$('.news-list .container').append(
							$(response).find('.wp-pagination')
						);
						$('.global-breadcrumb').html(
							$(response).find('.global-breadcrumb').html()
						);
						$('.news-list .list').html(
							$(response).find('.news-list .list').html()
						);
					},
					complete: function () {
						window.history.replaceState({}, '', url);
						window.triggerLozad();
					},
				});
			});
		}
	}
	handleAjaxPage();
});
