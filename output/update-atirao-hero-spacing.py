from pathlib import Path

root = Path(r'C:\wamp64\www\AtiraoSite\web_site')
view = root / 'resources/views/components/home/hero-section.blade.php'
css = root / 'public/siteStyle/atirao-home.css'
markup = view.read_text(encoding='utf-8')
start = markup.index('            <p class="atirao-hero__subtitle atirao-reveal"')
end = markup.index('        <!-- <div class="atirao-hero__actions', start)
replacement = '''        <div class="atirao-hero__intro atirao-reveal" data-atirao-reveal>
            <p class="atirao-hero__subtitle">{{ __('home.hero.subtitle') }}</p>
            <p class="atirao-hero__description">{{ __('home.hero.description') }}</p>
        </div>

'''
markup = markup[:start] + replacement + markup[end:]
styles = css.read_text(encoding='utf-8')
anchor = '.atirao-home .atirao-hero__actions {'
assert styles.count(anchor) >= 1
rules = '''/* Keep the supporting headline and description together as one message. */
.atirao-home .atirao-hero__intro {
    display: grid;
    gap: 4px;
    width: min(100%, 800px);
    margin: 16px auto 0;
}

.atirao-home .atirao-hero__intro .atirao-hero__subtitle,
.atirao-home .atirao-hero__intro .atirao-hero__description {
    margin: 0 auto;
    text-wrap: balance;
}

'''
assert '.atirao-home .atirao-hero__intro {' not in styles
styles = styles.replace(anchor, rules + anchor, 1)
view.write_text(markup, encoding='utf-8')
css.write_text(styles, encoding='utf-8')
print('Updated hero intro: one reveal group, 4px gap, existing typography preserved.')

