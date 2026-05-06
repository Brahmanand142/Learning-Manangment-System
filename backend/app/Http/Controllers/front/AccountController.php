<?php

namespace App\Http\Controllers\front;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\User;
use App\Models\Course;
use App\Models\Activity;
use App\Models\Chapter;
use App\Models\Lesson;
use App\Models\Enrollment;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Validator;
use Illuminate\Support\Facades\Auth;

class AccountController extends Controller
{
    public function register(Request $request)
    {
        $validator = validator::make($request->all(), [
            'name' => 'required|string|max:255',
            'email' => 'required|string|email|max:255|unique:users',
            'password' => 'required|string|min:8',
        ]);
        if ($validator->fails()) {
            return response()->json(['errors' => $validator->errors()], 422); // Return validation errors with a 422 Unprocessable Entity status code
        }
        $user = User::create([
            'name' => $request->name,
            'email' => $request->email,
            'password' => Hash::make($request->password),
        ]);
        $token = $user->createToken('auth_token')->plainTextToken; // Generate a new token for the user
        return response()->json(['access_token' => $token,
         'token_type' => 'Bearer',
         'message' => 'User registered successfully']);

    }
    public function authenticate(Request $request)
    {
        $validator = validator::make($request->all(), [
            'email' => 'required|string|email',
            'password' => 'required|string',
        ]);
        if ($validator->fails()) {
            return response()->json([
                'status' => 'error',
                'errors' => $validator->errors()
                ], 400); // Return validation errors with a 400 Bad Request status code
        }
             if (Auth::attempt([
            'email' => $request->email,
            'password' => $request->password
            ])) {
            // $user = User::find(Auth::user()->id); // Retrieve the authenticated user
            $user = Auth::user(); // Get the authenticated user instance
            $token = $user->createToken('auth_token')->plainTextToken; // Generate a new token for the user
            return response()->json([
                'status' => 'success',
                'name' => $user->name,
                'id' => $user->id,
                'access_token' => $token,
                'token_type' => 'Bearer',
                'message' => 'User authenticated successfully'
            ]);
        }else{
            return response()->json([
                'status' => 'error',
                'message' => 'Invalid email or password'], 401); // Return an error message with a 401 Unauthorized status code
        }

    }

    public function courses(Request $request)
    {

        $courses = Course::where('user_id', $request->user()->id)->with('level')->get();
        return response()->json([
            'status' => 200,
            'courses' => $courses,
            'message' => 'Courses retrieved successfully'
        ], 200);
    }

    public function enrollments(Request $request)
    {
        $enrollments = Enrollment::where('user_id', $request->user()->id)
                                        ->with('course', 'course.level')
                                        ->get();
        return response() -> json([
            'status' => 200,
            'message' => 'Fetch enrolled courses successfully',
            'data' => $enrollments
        ],200);
    }

    public function course($id, Request $request)
    {
        $count = Enrollment::where([
            'user_id'=> $request->user()->id,
            'course_id'=>$id
        ])->count();
        if($count == 0){
            return response()->json([
                'status' => 404,
                'message' => 'You cannot access this course'
            ],404);
        }
        $course = Course:: where('id', $id)
                    ->withCount('chapters')
                    ->with(['level',
                     'language',
                     'category',
                     'chapters' => function($query){
                        $query->withCount(['lessons' => function ($q){
                            $q -> where('status', 1);
                            // $q -> whereNotNull('video');
                        }]);
                        $query->withSum(['lessons' => function ($q) {
                            $q -> where('status', 1);
                            // $q -> whereNotNull('video');
                        }], 'duration');
                     },
                      'chapters.lessons' => function ($q){
                        $q -> where('status', 1);
                        // $q -> whereNotNull('video');
                     }
                     ])
                    ->first();
        $activeLesson = collect();
        // if no activity saved then show first lesson of the first chapter
        $activityCount = Activity::where([
            'user_id' =>$request->user()->id,
            'course_id'=> $id
        ])->count();

        if($activityCount == 0){
            $chapter = Chapter::where('course_id', $id)
                        ->orderBy('sort_order', 'ASC')
                        ->first();
            $lesson = Lesson::where('chapter_id', $chapter->id)
                        ->where('status', 1)
                        ->whereNotNull('video')
                        ->OrderBy('sort_order', 'ASC')
                        ->first();
            $activity = new Activity();
            $activity->course_id = $id;
            $activity->user_id = $request->user()->id;
            // $activity->course_id = $id;
            $activity->chapter_id = $chapter->id;
            $activity->lesson_id = $lesson-> id;
            $activity->is_last_watched = true;
            $activity->save();

            $activeLesson = $lesson;
        }
        else{
            $activity = Activity::where([
                'user_id' => $request->user()->id,
                'course_id' => $id
            ])->first();
            $activeLesson = Lesson::where('id', $activity->lesson_id)
                            ->first();
        }
        return response()->json([
            'status' => 200,
            'data' => $course,
            'activeLesson' => $activeLesson
        ],200);
    }

    public function saveUserActivity(Request $request)
    {
        Activity::where([
            'user_id' => $request->user()->id,
            'course_id' => $request->course_id
        ])->update(['is_last_watched' => 'no']);

        Activity::updateOrInsert(
            [
            'user_id' => $request -> user()->id,
            'course_id' => $request -> course_id,
            'lesson_id' => $request -> lesson_id,
            'chapter_id' => $request -> chapter_id,
        ],
        [
            'is_last_watched' => 'yes'
        ]);
        return response() ->json([
            'status' => 200,
            'message'=> 'User activity saved successfully'
        ]);
    }
}
