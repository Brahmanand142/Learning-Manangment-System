<?php

namespace App\Http\Controllers\front;

use Illuminate\Http\Request;
use App\Http\Controllers\Controller;
use Illuminate\Support\Facades\Validator;
use Illuminate\Support\Facades\Auth;
use App\Models\Requirement;

class RequirementsController extends Controller
{
      public function index(Request $request)
    {

        $requirements = Requirement::where('course_id', $request->course_id)->
        orderBy('sort_order', 'ASC')->get();// Retrieve requirements based on the provided course_id
        return response()->json([
         'status' => '200',
         'data' => $requirements
         ], 200); // Return the requirements with a 200 OK status code
    }
    public function store(Request $request)
    {
        // dd($request->all());
       $validator = Validator::make($request->all(), [
            'requirement' => 'required',
            'course_id' => 'required', // Ensure the course_id exists in the courses table
        ]);
        if ($validator->fails()) {
            return response()->json([
                'status' => '400',
                'errors' => $validator->errors()], 400); // Return validation errors with a 400 Bad Request status code
        }

        $requirement = new Requirement();
        $requirement->course_id = $request->course_id;
        $requirement->text = $request->requirement;
        $requirement->sort_order = 1000; // Set a default sort order value (you can adjust this as needed)
        $requirement->save();

        return response()->json([
            'status' => '200',
            'data'=> $requirement,
            'message' => 'Requirement created successfully' ]); // Return the created requirement with a 201 Created status code
    }
    public function update(Request $request, $id)
    {
         $requirement = Requirement::find($id);
        if (!$requirement) {
            return response()->json([
                'status' => '404',
                'message' => 'Requirement not found'], 404); // Return a 404 Not Found status code if the requirement does not exist
        }
        $validator = Validator::make($request->all(), [
            'requirement' => 'required',
            // 'course_id' => 'required|exists:courses,id', // Ensure the course_id exists in the courses table
        ]);
        if ($validator->fails()) {
            return response()->json([
                'status' => '400',
                'errors' => $validator->errors()], 400); // Return validation errors with a 400 Bad Request status code
        }

        $requirement->text = $request->requirement;
        $requirement->save();

        return response()->json([
            'status' => '200',
            'data' => $requirement,
            'message' => ' Requirement updated successfully'
        ], 200); // Return the updated requirement with a 200 OK status code
    }
    public function destroy($id)
    {
        $requirement = Requirement::find($id);
        if (!$requirement) {
            return response()->json([
                'status' => '404',
                'message' => 'requirement not found'], 404); // Return a 404 Not Found status code if the requirement does not exist
        }
        $requirement->delete();
        return response()->json([
            'status' => '200',
            'data' => $requirement,
            'message' => 'Requirement deleted successfully'
        ], 200); // Return a 200 OK status code if the requirement is deleted successfully
    }

    public function sortRequirement(Request $request){
         if(!empty($request->requirements)){
            foreach($request->requirements as $key => $requirement){
                Requirement :: where('id', $requirement['id'])->update(['sort_order'=> $key]);
            }
        }
        return response()->json([
            'status' => '200',
            'data' => $requirement,
            'message' => ' Requirement Ordered saved successfully'
        ], 200); // Return a 200 OK status code if the requirement is deleted successfully

    }
}
