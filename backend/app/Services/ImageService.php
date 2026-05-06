<?php

namespace App\Services;

use Illuminate\Support\Facades\Http;

class ImageService
{
   public function getCourseImage($query)
{
    $response = Http::get('https://api.unsplash.com/search/photos', [
        'query' => $query,
        'client_id' => config('services.unsplash.key'),
        'per_page' => 10
    ]);

    if ($response->successful() && count($response['results']) > 0) {
        $images = $response['results'];

        $randomImage = $images[array_rand($images)];

        return $randomImage['urls']['regular'];
    }

    return null;
}
}
