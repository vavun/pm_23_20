const fs = require('fs');
const gulp = require('gulp');
const fileInclude = require('gulp-file-include');
const sass = require('gulp-sass')(require('sass'));
const cssnano = require('gulp-cssnano');
const concat = require('gulp-concat');
const uglify = require('gulp-uglify');
const imagemin = require('gulp-imagemin');
const browserSync = require('browser-sync').create();

const paths = {
    src: 'src/app',
    dist: 'dist',
    html: ['src/app/**/*.html', '!src/app/components/**/*.html'],
    htmlWatch: 'src/app/**/*.html',
    data: 'src/app/data.json',
    scssEntry: 'src/app/scss/main.scss',
    scssWatch: 'src/app/scss/**/*.scss',
    js: 'src/app/js/**/*.js',
    imgs: 'src/app/imgs/**/*',
    bootstrapCss: 'node_modules/bootstrap/dist/css/bootstrap.min.css',
    bootstrapJs: [
        'node_modules/bootstrap/dist/js/bootstrap.bundle.min.js',
        'node_modules/bootstrap/dist/js/bootstrap.min.js'
    ],
    vendorCss: 'node_modules/nouislider/dist/nouislider.min.css',
    vendorJs: 'node_modules/nouislider/dist/nouislider.min.js'
};

// Логування помилки без зупинки watcher
function handleError(err) {
    console.error(err.toString());
    this.emit('end');
}

// 0. Очищення папки dist (щоб видалені у src файли не залишались у збірці)
function clean(done) {
    fs.rmSync(paths.dist, { recursive: true, force: true });
    done();
}

// 1. HTML з підтримкою file include (header, footer тощо)
function html() {
    return gulp.src(paths.html)
        .pipe(fileInclude({ prefix: '@@', basepath: '@file' }).on('error', handleError))
        .pipe(gulp.dest(paths.dist))
        .pipe(browserSync.stream());
}

// 1b. Копіювання файлу даних data.json у dist (ЛР №5)
function data() {
    return gulp.src(paths.data)
        .pipe(gulp.dest(paths.dist))
        .pipe(browserSync.stream());
}

// 2. Копіювання мініфікованого CSS Bootstrap у dist/css
function bootstrapCss() {
    return gulp.src(paths.bootstrapCss)
        .pipe(gulp.dest(`${paths.dist}/css`))
        .pipe(browserSync.stream());
}

// 2b. Копіювання мініфікованого CSS сторонніх бібліотек (noUiSlider) у dist/css
function vendorCss() {
    return gulp.src(paths.vendorCss)
        .pipe(gulp.dest(`${paths.dist}/css`))
        .pipe(browserSync.stream());
}

// 3. Компіляція SCSS у єдиний мінімізований CSS (dist/css/index.min.css)
function styles() {
    return gulp.src(paths.scssEntry)
        .pipe(sass().on('error', sass.logError))
        .pipe(concat('index.min.css'))
        .pipe(cssnano())
        .pipe(gulp.dest(`${paths.dist}/css`))
        .pipe(browserSync.stream());
}

// 4. Копіювання мініфікованого JS Bootstrap у dist/js
function bootstrapJs() {
    return gulp.src(paths.bootstrapJs)
        .pipe(gulp.dest(`${paths.dist}/js`))
        .pipe(browserSync.stream());
}

// 4b. Копіювання мініфікованого JS сторонніх бібліотек (noUiSlider) у dist/js
function vendorJs() {
    return gulp.src(paths.vendorJs)
        .pipe(gulp.dest(`${paths.dist}/js`))
        .pipe(browserSync.stream());
}

// 5. JavaScript: об'єднання всіх файлів в один і мініфікація
function scripts() {
    return gulp.src(paths.js)
        .pipe(concat('main.js'))
        .pipe(uglify().on('error', handleError))
        .pipe(gulp.dest(`${paths.dist}/js`))
        .pipe(browserSync.stream());
}

// 6. Оптимізація зображень
// { encoding: false } — щоб Gulp 5 не перетворював бінарні файли на текст
function images() {
    return gulp.src(paths.imgs, { encoding: false })
        .pipe(imagemin({ verbose: true }).on('error', handleError))
        .pipe(gulp.dest(`${paths.dist}/imgs`))
        .pipe(browserSync.stream());
}

// 7. Локальний сервер з автоматичним оновленням браузера
function serve(done) {
    browserSync.init({
        server: { baseDir: `./${paths.dist}` },
        notify: false
    });
    done();
}

// 8. Watcher, який відслідковує зміни у проєкті
function watch(done) {
    gulp.watch(paths.htmlWatch, html);
    gulp.watch(paths.data, data);
    gulp.watch(paths.scssWatch, styles);
    gulp.watch(paths.js, scripts);
    gulp.watch(paths.imgs, images);
    done();
}

const build = gulp.series(
    clean,
    gulp.parallel(html, data, bootstrapCss, vendorCss, styles, bootstrapJs, vendorJs, scripts, images)
);

exports.clean = clean;
exports.html = html;
exports.data = data;
exports.bootstrapCss = bootstrapCss;
exports.vendorCss = vendorCss;
exports.styles = styles;
exports.bootstrapJs = bootstrapJs;
exports.vendorJs = vendorJs;
exports.scripts = scripts;
exports.images = images;
exports.build = build;
exports.default = gulp.series(build, serve, watch);