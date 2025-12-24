<?php

use Illuminate\Console\Command;
use GuzzleHttp\Client;
use Symfony\Component\DomCrawler\Crawler;
use App\Models\Article;

class ScrapeBlogs extends Command
{
    protected $signature = 'scrape:beyondchats';

    public function handle()
    {
        $client = new Client();
        $html = $client->get('https://beyondchats.com/blogs/')->getBody();
        $crawler = new Crawler($html);

        $crawler->filter('.blog-card')->slice(-5)->each(function ($node) {
            $title = $node->filter('h3')->text();
            $url = $node->filter('a')->attr('href');

            Article::create([
                'title' => $title,
                'content' => 'Scraped placeholder',
                'source_url' => $url
            ]);
        });
    }
}
