<?php

namespace App\Http\Controllers\front;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\Category;
use App\Models\Course;
use App\Models\Level;
use App\Models\Language;
use App\Models\Enrollment;

class HomeController extends Controller
{
    public function fetchCategories()
    {
        $categories = Category::orderBy('name', 'ASC')->get();
        return response()->json([
            'status' => 200,
            'data' => $categories,
            'message' => 'Categories fetched successfully'
        ]);
    }
    public function fetchLevels()
    {
        $levels = Level::orderBy('created_at', 'ASC')->get();
        return response()->json([
            'status' => 200,
            'data' => $levels,
            'message' => 'Level fetched successfully'
        ]);
    }
    public function fetchLanguages()
    {
        $languages = Language::orderBy('name', 'ASC')->get();
        return response()->json([
            'status' => 200,
            'data' => $languages,
            'message' => 'Languages fetched successfully'
        ]);
    }
    public function fetchFeaturedCourse()
    {
        $courses = Course::orderBy('title', 'ASC')
                            ->with('level')
                            ->where('is_featured', 1)
                            ->where('status', 1)
                            ->get();
        return response()->json([
            'status' => 200,
            'data' => $courses,
            'message' => 'Featured courses fetched successfully'
        ], 200);
    }

    public function courses(Request $request){
        $courses = Course::where('status', 1)->with('level');

        //Filter by keyword
        if($request->keyword){
            $courses->where('title', 'LIKE', "%$request->keyword%");
            }
        //Filter by category
        if($request->category){
            $categoryArr = explode(',', $request->category);
            if(!empty($categoryArr)){
             $courses->whereIn('category_id', $categoryArr);
            }
        }
        //Filter by level
        if($request->level){
            $levelArr = explode(',', $request->level);
            if(!empty($levelArr)){
                $courses->whereIn('level_id', $levelArr);
            }
        }
        //Filter by language
        if($request->language){
            $languageArr = explode(',', $request->language);
            if(!empty($languageArr)){
                $courses->whereIn('language_id', $languageArr);
            }
        }

        if(!empty($request->sort))
            {
            $sortArr = ['asc', 'desc'];
            if(in_array($request->sort, $sortArr)){
                $courses = $courses->orderBy('created_at', $request->sort);
            }
            else{
                $courses = $courses->orderBy('created_at', 'DESC');
            }
            }

        $courses = $courses->get();
        return response()->json([
            'status' => 200,
            'data' => $courses,
            'message' => 'Courses fetched successfully'
        ], 200);
    }

    public function course($id) {
        $course = Course:: where('id', $id)
                    ->withCount('chapters')
                    ->with(['level', 'language', 'category', 'outcomes',
                    'requirements',
                     'chapters.lessons' => function ($q){
                        $q -> where('status', 1);
                        // $q -> whereNotNull('video');
                     },
                     'chapters' => function($query){
                        $query->withCount(['lessons' => function ($q){
                            $q -> where('status', 1);
                            // $q -> whereNotNull('video');
                        }]);
                        $query->withSum(['lessons' => function ($q) {
                            $q -> where('status', 1);
                            // $q -> whereNotNull('video');
                        }], 'duration');
                     }])
                    ->first();
        if (!$course) {
         return response()->json([
                'status' => 404,
                'message' => 'Course not found'
            ], 404);
            }

            $totalDuration = $course->chapters->sum('lessons_sum_duration');
            $totalLessons = $course->chapters->sum('lessons_count');

            $course->total_duration = $totalDuration;
            $course->total_lessons = $totalLessons;

            return response()->json([
                'status' => 200,
                'data' => $course,
                'message' => 'Course details fetched successfully'
            ], 200);

    }

    public function enroll (Request $request) {

        $user = $request->user();

        if (!$user) {
        return response()->json([
            'status' => 401,
            'message' => 'Unauthorized'
        ], 401);
         }

        $course = Course::find($request->course_id);
        if (!$course) {
            return response()->json([
                'status' => 404,
                'message' => 'Course not found'
            ], 404);
        }
        $count = Enrollment::where(['user_id' => $request-> user()->id,
                                    'course_id' => $request->course_id
                                    ])->count();
        if($count >0){
            return response()->json([
                'status' => 409,
                'message' => 'You are already enrollled'
            ], 409);
        }

        $enrollment = new Enrollment();
        $enrollment -> user_id =  $request->user()->id;
        $enrollment-> course_id =$request->course_id;
        $enrollment->save();

        return response() -> json([
            'status' => 200,
            'message' => 'You have successfully enrolled'
        ],200);
    }


}
