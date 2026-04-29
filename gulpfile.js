const gulp = require('gulp');
const cleanCSS = require('gulp-clean-css');
const terser = require('gulp-terser');
const concat = require('gulp-concat');
const imagemin = require('gulp-imagemin');
const webp = require('gulp-webp');
const browserSync = require('browser-sync').create();
const through = require('through2');
const fs = require('fs');
const path = require('path');

const paths = {
    html: ['*.html'],
    css: 'style.css',
    js: 'script.js',
    fonts: 'fonts/**/*',
    images: 'images/**/*',
    serviceWorker: 'sw.js',
    dist: 'dist'
};

function clean(done) {
    const distPath = path.resolve(__dirname, paths.dist);
    if (distPath !== path.resolve(__dirname)) {
        fs.rmSync(distPath, { recursive: true, force: true });
    }
    done();
}

gulp.task('css', () => {
    return gulp.src(paths.css)
        .pipe(cleanCSS({ level: 2 }))
        .pipe(concat('style.min.css'))
        .pipe(gulp.dest('dist/css'))
        .pipe(browserSync.stream());
});

gulp.task('js', () => {
    return gulp.src(paths.js)
        .pipe(terser())
        .pipe(concat('script.min.js'))
        .pipe(gulp.dest('dist/js'))
        .pipe(browserSync.stream());
});

function hasImages() {
    return fs.existsSync(path.resolve(__dirname, 'images'));
}

gulp.task('images', done => {
    if (!hasImages()) {
        done();
        return;
    }

    return gulp.src(paths.images)
        .pipe(imagemin())
        .pipe(gulp.dest('dist/images'));
});

gulp.task('webp', done => {
    if (!hasImages()) {
        done();
        return;
    }

    return gulp.src('images/*.{png,jpg,jpeg}')
        .pipe(webp({quality: 75}))
        .pipe(gulp.dest('dist/images'));
});

function optimizeHtml() {
    return through.obj((file, enc, cb) => {
        if (file.isBuffer()) {
            let html = file.contents.toString(enc);

            html = html
                .replace(/\s*<link rel="preconnect" href="https:\/\/fonts\.googleapis\.com">\s*/g, '\n')
                .replace(/\s*<link rel="preconnect" href="https:\/\/fonts\.gstatic\.com" crossorigin>\s*/g, '\n')
                .replace(/\s*<link href="https:\/\/fonts\.googleapis\.com[^"]+" rel="stylesheet" media="print" onload="this\.media='all'">\s*/g, '\n')
                .replace(/\s*<link rel="preload" href="fonts\/(?:Inter|PlayfairDisplay)\.woff2" as="font" type="font\/woff2" crossorigin>\s*/g, '\n')
                .replace(/href="dist\/css\/style\.min\.css"/g, 'href="css/style.min.css"')
                .replace(/src="dist\/js\/script\.min\.js"/g, 'src="js/script.min.js"')
                .replace(/navigator\.serviceWorker\.register\('\/sw\.js'\)/g, "navigator.serviceWorker.register('sw.js')")
                .replace(/--font-heading:\s*'PlayfairLocal', 'Playfair Display', serif;/g, "--font-heading: 'Stocky', Georgia, serif;")
                .replace(/--font-heading:\s*'Playfair Display', serif;/g, "--font-heading: 'Stocky', Georgia, serif;")
                .replace(/--font-body:\s*'InterLocal', Inter, system-ui, -apple-system, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif;/g, '--font-body: system-ui, -apple-system, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif;')
                .replace(/--font-body:\s*'Inter', sans-serif;/g, '--font-body: system-ui, -apple-system, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif;')
                .replace(/<img src="https:\/\/picsum\.photos\/seed\/([^/]+)\/1200\/600\.webp"([^>]*class="detail-img")>/g, '<img src="https://picsum.photos/seed/$1/960/540.webp"$2 loading="lazy" decoding="async">');

            file.contents = Buffer.from(html);
        }
        cb(null, file);
    });
}

gulp.task('html', () => {
    return gulp.src(paths.html)
        .pipe(optimizeHtml())
        .pipe(gulp.dest(paths.dist));
});

gulp.task('fonts', () => {
    return gulp.src(paths.fonts, { allowEmpty: true })
        .pipe(gulp.dest('dist/fonts'));
});

gulp.task('sw', () => {
    return gulp.src(paths.serviceWorker)
        .pipe(gulp.dest(paths.dist));
});

gulp.task('serve', gulp.series('css', 'js', 'images', 'webp', () => {
    browserSync.init({
        server: "./"
    });

    gulp.watch('style.css', gulp.series('css'));
    gulp.watch('script.js', gulp.series('js'));
    gulp.watch('index.html').on('change', browserSync.reload);
}));

gulp.task('preview', () => {
    browserSync.init({
        server: paths.dist,
        open: false
    });
});

gulp.task('build', gulp.series(clean, gulp.parallel('css', 'js', 'images', 'webp', 'fonts', 'sw'), 'html'));
gulp.task('default', gulp.series('serve'));
