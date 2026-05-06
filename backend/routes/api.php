<?php


use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\front\AccountController;
use App\Http\Controllers\front\CourseController;
use App\Http\Controllers\front\CategoryController;
use App\Http\Controllers\front\LevelController;
use App\Http\Controllers\front\LanguageController;
use App\Http\Controllers\front\OutcomeController;
use App\Http\Controllers\front\RequirementsController;
use App\Http\Controllers\front\ChapterController;
use App\Http\Controllers\front\LessonController;
use App\Http\Controllers\front\HomeController;


Route::get('/boot', function () {
    return 'Laravel is working';
});
Route::post('/register', [AccountController::class, 'register']);
Route::post('/login', [AccountController::class, 'authenticate']);

Route::get('/user', function (Request $request) {
    return $request->user();
})->middleware('auth:sanctum');

    Route::get('/fetch-categories', [HomeController::class, 'fetchCategories']);
    Route::get('/fetch-levels', [HomeController::class, 'fetchLevels']);
    Route::get('/fetch-languages', [HomeController::class, 'fetchLanguages']);
    Route::get('/fetch-featured-courses', [HomeController::class, 'fetchFeaturedCourse']);
    Route::get('/fetch-courses', [HomeController::class, 'courses']);
    Route::get('/fetch-course/{id}', [HomeController::class, 'course']);

Route::middleware('auth:sanctum')->group(function () {
     // Protected routes that require authentication
    Route::post('/courses', [CourseController::class, 'store']);
    Route::get('/courses/meta-data', [CourseController::class, 'metaData']);
    Route::get('/courses/{id}', [CourseController::class, 'show']);
    Route::put('/courses/{id}', [CourseController::class, 'update']);
    Route::post('/change-course-status/{id}', [CourseController::class, 'changeStatus']);
    Route::post('/save-course-image/{id}', [CourseController::class, 'saveCourseImage']);
    Route::delete('/course/{id}', [CourseController::class, 'destroy']);

    Route::get('/test-delete/{id}', function ($id) {
    return "Working " . $id;
    // for testing delete method in course controller  open this http://127.0.0.1:8000/api/test-delete/1
    });


    //Outcomes routes
    Route::get('/outcomes', [OutcomeController::class, 'index']);
    Route::post('/outcomes', [OutcomeController::class, 'store']);
    Route::put('/outcomes/{id}', [OutcomeController::class, 'update']);
    Route::delete('/outcomes/{id}', [OutcomeController::class, 'destroy']);
    Route::post('/sort-outcomes', [OutcomeController::class, 'sortOutcomes']);

    //Requirement routes
    Route::get('/requirements', [RequirementsController::class, 'index']);
    Route::post('/requirements', [RequirementsController::class, 'store']);
    Route::put('/requirements/{id}', [RequirementsController::class, 'update']);
    Route::delete('/requirements/{id}', [RequirementsController::class, 'destroy']);
    Route::post('/sort-requirements', [RequirementsController::class, 'sortRequirement']);

    //Chapter routes
    Route::get('/chapters', [ChapterController::class, 'index']);
    Route::post('/chapters', [ChapterController::class, 'store']);
    Route::put('/chapters/{id}', [ChapterController::class, 'update']);
    Route::delete('/chapters/{id}', [ChapterController::class, 'destroy']);
    Route::post('/sort-chapters', [ChapterController::class, 'sortChapter']);

    //Lessons routes
    Route::get('/lessons/{id}', [LessonController::class, 'index']);
    Route::post('/lessons', [LessonController::class, 'store']);
    Route::put('/lessons/{id}', [LessonController::class, 'update']);
    Route::delete('/lessons/{id}', [LessonController::class, 'destroy']);
    Route::post('/sort-lessons', [LessonController::class, 'sortLessons']);
    Route::post('/save-lesson-video/{id}', [LessonController::class, 'saveVideo']);

    //Additional route to get courses of the authenticated user
    Route::get('/my-courses', [AccountController::class, 'courses']);
    Route::post('/enroll-course', [HomeController::class, 'enroll']);
    Route::get('/enrollments', [AccountController::class, 'enrollments']);
    Route::get('/enroll/{id}', [AccountController::class, 'course']);
    Route::post('/save-activity', [AccountController::class, 'saveUserActivity']);

});
