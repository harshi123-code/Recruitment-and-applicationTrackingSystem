module.exports.index = function(req, res) {
    res.render('index', { title: 'Express' });
};
module.exports.locationinfo = function(req, res) {
    res.render('location-info', { title: 'Location Info' });
};
module.exports.reviews = function(req, res) {
    res.render('location-review-form', { title: 'Location Reviews' });
};

module.exports.about = function(req, res) {
    res.render('about', { title: 'About' });
}
