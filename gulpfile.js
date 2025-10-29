const { series, parallel, src, dest } = require('gulp');
const unglify = require('gulp-uglify')
const rename = require('gulp-rename');


function defaultTask() {
    return src('*.{html,js}').
    pipe(dest('dist/'));
}

function minifyJS() {
    return src('*.js')
        .pipe(unglify())
        .pipe(rename(function (path) {
            path.extname = ".min.js";
        }))
        .pipe(dest('dist/'));
}

exports.default = defaultTask;
exports.minifyJS = minifyJS;