<?php

namespace App\Http\Controllers\front;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\Chapter;
use Illuminate\Support\Facades\Validator;
use Illuminate\Support\Facades\Auth;

class ChapterController extends Controller
{
     public function index(Request $request)
    {
        $chapters = Chapter::where('course_id', $request->course_id)->
        orderBy('sort_order','ASC')->get(); // Retrieve chapters based on the provided course_id
        return response()->json([
         'status' => '200',
         'data' => $chapters
         ], 200); // Return the chapters with a 200 OK status code
    }

    public function store(Request $request)
    {
        // dd($request->all());
       $validator = Validator::make($request->all(), [
           'chapter' => 'required',
            'course_id' => 'required|exists:courses,id', // Ensure the course_id exists in the courses table
        ]);
        if ($validator->fails()) {
            return response()->json([
                'status' => '400',
                'errors' => $validator->errors()], 400); // Return validation errors with a 400 Bad Request status code
        }

        $chapter = new Chapter();
        $chapter->course_id = $request->course_id;
        $chapter->title = $request->chapter;
        $chapter->sort_order = 1000; // Set a default sort order value (you can adjust this as needed)
        $chapter->save();

        return response()->json([
            'status' => '200',
            'data'=> $chapter,
            'message' => 'chapter created successfully', 'chapter' => $chapter], 201); // Return the created chapter with a 201 Created status code
    }

    public function update(Request $request, $id)
    {
         $chapter = Chapter::find($id);
        if (!$chapter) {
            return response()->json([
                'status' => '404',
                'message' => 'chapter not found'], 404); // Return a 404 Not Found status code if the chapter does not exist
        }
        $validator = Validator::make($request->all(), [
            'chapter' => 'required',
            // 'course_id' => 'required|exists:courses,id', // Ensure the course_id exists in the courses table
        ]);
        if ($validator->fails()) {
            return response()->json([
                'status' => '400',
                'errors' => $validator->errors()], 400); // Return validation errors with a 400 Bad Request status code
        }

        $chapter->title = $request->chapter;
        $chapter->save();
        $chapter->load('lessons'); // Load the related lessons to include them in the response

        return response()->json([
            'status' => '200',
            'data' => $chapter,
            'message' => 'chapter updated successfully'
        ], 200); // Return the updated chapter with a 200 OK status code
    }
    public function destroy($id)
    {
        $chapter = Chapter::find($id);
        if (!$chapter) {
            return response()->json([
                'status' => '404',
                'message' => 'chapter not found'], 404); // Return a 404 Not Found status code if the chapter does not exist
        }
        $chapter->delete();
        return response()->json([
            'status' => '200',
            'data' => $chapter,
            'message' => 'chapter deleted successfully'
        ], 200); // Return a 200 OK status code if the chapter is deleted successfully
    }
    // This method will update the sort order of chapters based on the provided array of chapters with their new sort order
    public function sortChapter(Request $request){
        $courseId = '';
        if(!empty($request->chapters)){
            foreach($request->chapters as $key => $chapter){
                $courseId = $chapter['course_id'];
                Chapter::where('id', $chapter['id'])->update(['sort_order'=> $key]);
            }
        }
        $chapters = Chapter::where('course_id', $courseId)->with('lessons')->orderBy('sort_order','ASC')->get(); // Retrieve chapters based on the provided course_id
        return response()->json([
            'status' => '200',
            'chapters' => $chapters,
            'message' => 'chapter Ordered saved successfully'
        ], 200); // Return a 200 OK status code if the chapter is deleted successfully
    }


}
