<?php

namespace App\Http\Controllers\front;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\Lesson;
use App\Models\Chapter;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Validator;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\File;

class LessonController extends Controller
{
     public function index($id) // for showing data in update form
    {
        $lesson = Lesson::find($id);
        if (!$lesson) {
            return response()->json([
                'status' => 404,
                'message' => 'lesson not found'], 404); // Return a 404 Not Found status code if the lesson does not exist
        }

        return response()->json([
         'status' => 200,
         'data' => $lesson
         ], 200); // Return the lessons with a 200 OK status code
    }

        public function store(Request $request)
        {
            // dd($request->all());
            $validator = Validator::make($request->all(), [
                'chapter_id' => 'required|exists:chapters,id',
                'lesson' => 'required',
            ]);

            if ($validator->fails()) {
                return response()->json([
                    'status' => 400,
                    'errors' => $validator->errors()
             ], 400);
            }

        $lesson = new Lesson();
        $lesson->chapter_id = $request->chapter_id;
        $lesson->title = $request->lesson;
        $lesson->sort_order = 1000;
        $lesson->status = $request->status ?? 1; // ✅ FIX
        $lesson->save();

        return response()->json([
            'status' => 201,
            'data'=> $lesson,
            'message' => 'lesson created successfully'
         ], 201); // Return the created lesson with a 201 Created status code
        }

    public function update(Request $request, $id)
    {
        $lesson = Lesson::find($id);
        if (!$lesson) {
            return response()->json([
                'status' => '404',
                'message' => 'lesson not found'], 404); // Return a 404 Not Found status code if the lesson does not exist
        }
        $validator = Validator::make($request->all(), [
            'lesson' => 'required',
          'chapter_id' => 'required|exists:chapters,id',
        ]);
        if ($validator->fails()) {
            return response()->json([
                'status' => '400',
                'errors' => $validator->errors()], 400); // Return validation errors with a 400 Bad Request status code
        }

        $lesson->chapter_id = $request->chapter_id;
        $lesson->title = $request->lesson;
        $lesson->is_free_preview = ($request->is_free_preview == false) ?'no' :'yes';
        $lesson->duration = $request->duration;
        $lesson->description = $request->description;
        $lesson->status = $request->status;
        $lesson->save();

        return response()->json([
            'status' => 200,
            'data' => $lesson,
            'message' => 'Lesson updated successfully'
        ], 200); // Return the updated lesson with a 200 OK status code
    }
    public function destroy($id)
    {
        $lesson = Lesson::find($id);
        if (!$lesson) {
            return response()->json([
                'status' => '404',
                'message' => 'lesson not found'], 404); // Return a 404 Not Found status code if the lesson does not exist
        }
        $chapterId = $lesson->chapter_id; // Store the chapter ID before deleting the lesson
        $lesson->delete();

        return response()->json([
            'status' => '200',
            'data' => $lesson,
            'message' => 'Lesson deleted successfully'
        ], 200); // Return a 200 OK status code if the lesson is deleted successfully
    }
    //This method is for uploading video for a lesson
    public function saveVideo(Request $request, $id)
    {
        $lesson = Lesson::find($id);
        if (!$lesson) {
            return response()->json([
                'status' => 404,
                'message' => 'lesson not found'], 404); // Return a 404 Not Found status code if the lesson does not exist
        }
        $validator = Validator::make($request->all(), [
            'video' => 'required|file|mimes:mp4,mov,avi,wmv|max:204800', // Max size 200MB
        ]);
        if ($validator->fails()) {
            return response()->json([
                'status' => 400,
                'errors' => $validator->errors()], 400); // Return validation errors with a 400 Bad Request status code
        }
    if ($lesson->video) {
            // Delete the old video file if it exists
            $oldVideoPath = public_path($lesson->video);
            if (File::exists($oldVideoPath)) {
                File::delete($oldVideoPath);
            }
        }

        // Store the video file
        $video = $request->video;
        $ext = $video->getClientOriginalExtension();
        $videoName = 'lesson_' . $id . '_' . time() . '.' . $ext;
        $video->move(public_path('uploads/lessons/videos'),$videoName); // Move the uploaded video to the desired location
        $lesson->video =  $videoName; // Save the video name to the lesson record
        $lesson->save();

        // return response($lesson->video, 200);
        return response()->json([
            'status' => 200,
            'data' => $lesson,
            'message' => 'Video uploaded successfully'
        ], 200); // Return a 200 OK status code if the video is uploaded successfully
    }
    // This method is for sorting the outcomes of a course
     public function sortLessons(Request $request){
        $chapterId ='';
        if(!empty($request->lessons)){
            foreach($request->lessons as $key => $lesson){
                $chapterId = $lesson['chapter_id'];
                Lesson :: where('id', $lesson['id'])->update(['sort_order'=> $key]);
            }
        }
        $chapter = Chapter::where('id', $chapterId)->with('lessons')->first();
        return response()->json([
            'status' => '200',
            'chapter' => $chapter,
            // 'data' => $lesson,
            'message' => 'Lesson Ordered saved successfully'
        ], 200); // Return a 200 OK status code if the lesson is deleted successfully
    }
}
