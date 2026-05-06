<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Lesson extends Model
{
    protected $appends = ['video_url'];
    function getVideoUrlAttribute()
    {
        if(!$this->video) {
            return null;
        }
        return asset('uploads/lessons/videos/' . $this->video);
    }
    
}
