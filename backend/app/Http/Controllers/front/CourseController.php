<?php

namespace App\Http\Controllers\front;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\Course;
use App\Models\Chapter;
use App\Models\Lesson;
use App\Models\Category;
use App\Models\Level;
use App\Models\Language;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Validator;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\File;
use App\Services\ImageService;




class CourseController extends Controller
{
    public function index()
    {
        return response()->json(['message' => 'Course index']);
    }

   public function store(Request $request, ImageService $imageService)
{
    $validator = Validator::make($request->all(), [
        'title' => 'required|string|max:255',
    ]);

    if ($validator->fails()) {
        return response()->json([
            'status' => 400,
            'errors' => $validator->errors()
        ], 400);
    }

    $course = new Course();
    $course->title = $request->title;
    $course->status = 0;
    $course->user_id = $request->user()->id;

    // ✅ IMPROVED QUERY (ADD THIS HERE)
    $query = $request->title . ' programming education technology';

    // ✅ PASS IT TO SERVICE
    $imageUrl = $imageService->getCourseImage($query);

    $course->image = $imageUrl ?? null;

    $course->save();

    return response()->json([
        'status' => 200,
        'message' => 'Course created successfully',
        'data' => $course
    ], 201);
}

    public function metaData()
    {
         $categories = Category::all();
         $levels = Level::all();
         $languages = Language::all();
         return response()->json([
             'status' => 'success',
             'categories' => $categories,
             'levels' => $levels,
             'languages' => $languages
         ]);

    }
    public function show($id)
    {
      $course = Course::with('chapters', 'chapters.lessons')->find($id);
         if(!$course) {
            return response()->json([
                'status' => 'error',
                'message' => 'Course not found'], 404);
         }
         return response()->json([
             'status' => 'success',
             'course' => $course,
             'message' => 'Course retrieved successfully'
         ]);

    }
    public function update(Request $request, $id)
    {
        $course = Course::find($id);
         if(!$course) {
            return response()->json([
                'status' => 'error',
                'message' => 'Course not found'], 404);
         }
         $validator = validator::make($request->all(), [
            'title' => 'required|string|max:255',
            'category' => 'required',
            'level' => 'required',
            'language' => 'required',
            'sell_price' => 'required|numeric|min:0'
             ]);
        if ($validator->fails()) {
            return response()->json([
                'status' => '400',
                'errors' => $validator->errors()], 400); // Return validation errors with a 400 Bad Request status code
        }

        // Update course details
        $course->title = $request->title;
        $course->category_id = $request->category;
        $course->level_id = $request->level;
        $course->language_id = $request->language;
        $course->price = $request->sell_price;
        $course->cross_price = $request->cross_price;
        $course->description = $request->description;
        $course->save();

        return response()->json([
            'status' => '200',
            'data'=> $course,
            'message' => 'Course updated successfully', 'course' => $course], 200);
    }

    //Image function

    public function saveCourseImage($id, Request $request)
    {
    $course = Course::find($id);
    if (!$course) {
        return response()->json([
            'status' => 404,
            'message' => 'Course not found'
        ], 404);
    }

    $validator = Validator::make($request->all(), [
        'image' => 'required|mimes:jpg,jpeg,png|max:5120',
    ]);

    if ($validator->fails()) {
        return response()->json([
            'status' => 400,
            'errors' => $validator->errors()
        ], 400);
    }

    $image = $request->file('image');

    // Delete old image
    if ($course->image != "") {
        $oldImage = public_path('uploads/course/' . $course->image);
        if (File::exists($oldImage)) {
            File::delete($oldImage);
        }
    }


    $image = $request->image;
    $ext = $image ->getClientOriginalExtension();
    $imageName = strtotime('now').'-'.$id.'.'.$ext;
    $image -> move(public_path('uploads/course'), $imageName);

    //Create small thumnail

    $manager = ImageManager::usingDriver(Driver::class);
    $image = $manager->decode('images/example.jpg');

    // crop the best fitting 5:3 (600x360) ratio and resize to 600x360 pixel
    $img->cover(600, 360);
    $img->save(public_path('uploads/course/small' .$imageName));


        $course->image = $imageName;
        $course->save();

        return response()->json([
            'status' => 200,
            'message' => 'Image uploaded successfully',
            'image' => $imageName,
            'thumbnail' => 'small-' . $imageName
        ]);
    }

    // Change course status (activate/deactivate)
    public function changeStatus(Request $request, $id)
    {
        $course = Course::find($id);
        if (!$course) {
            return response()->json([
                'status' => '404',
                'message' => 'course not found'], 404); // Return a 404 Not Found status code if the course does not exist
        }
        $course->status = $request->status; // Toggle the status
        $course->save();
        $message = $course->status == 1 ? 'Course activated successfully' : 'Course deactivated successfully';

        return response()->json([
            'status' => '200',
            'course' => $course,
            'message' => $message
        ], 200); // Return the updated course with a 200 OK status code
    }



public function destroy(Request $request, $id)
{
    $course = Course::where('id', $id)
        ->where('user_id', $request->user()->id)
        ->first();

    if (!$course) {
        return response()->json([
            'status' => 404,
            'message' => 'Course not found'
        ]);
    }

    // delete lessons first
    foreach ($course->chapters as $chapter) {
        foreach ($chapter->lessons as $lesson) {
            if ($lesson->video && File::exists(public_path($lesson->video))) {
                File::delete(public_path($lesson->video));
            }
            $lesson->delete();
        }

        $chapter->delete();
    }

    $course->delete();

    return response()->json([
        'status' => 200,
        'message' => 'Deleted successfully'
    ]);
}
}



