<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Course extends Model
{
    public function chapters() {
        return $this->hasMany(Chapter::class)->orderBy('sort_order', 'ASC'); //relation of many to many
    }
    public function outcomes() {
        return $this->hasMany(Outcome::class)->orderBy('sort_order', 'ASC');
    }
    public function requirements() {
        return $this->hasMany(Requirement::class)->orderBy('sort_order', 'ASC');
    }
    public function level (){
        return $this->belongsTo(Level::class);
    }
    public function language (){
        return $this->belongsTo(Language::class);
    }
    public function category (){
        return $this->belongsTo(Category::class);
    }
}
