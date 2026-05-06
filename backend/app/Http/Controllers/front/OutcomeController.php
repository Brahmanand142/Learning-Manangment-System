<?php

namespace App\Http\Controllers\front;

use Illuminate\Http\Request;
use App\Http\Controllers\Controller;
use App\Models\Outcome;
use Illuminate\Support\Facades\Validator;
use Illuminate\Support\Facades\Auth;

class OutcomeController extends Controller
{
    public function index(Request $request)
    {
        $outcomes = Outcome::where('course_id', $request->course_id)->
        orderBy('sort_order','ASC')->get(); // Retrieve outcomes based on the provided course_id
        return response()->json([
         'status' => '200',
         'data' => $outcomes
         ], 200); // Return the outcomes with a 200 OK status code
    }
    public function store(Request $request)
    {
        // dd($request->all());
       $validator = Validator::make($request->all(), [
           'outcome' => 'required',
            'course_id' => 'required|exists:courses,id', // Ensure the course_id exists in the courses table
        ]);
        if ($validator->fails()) {
            return response()->json([
                'status' => '400',
                'errors' => $validator->errors()], 400); // Return validation errors with a 400 Bad Request status code
        }

        $outcome = new Outcome();
        $outcome->course_id = $request->course_id;
        $outcome->text = $request->outcome;
        $outcome->sort_order = 1000; // Set a default sort order value (you can adjust this as needed)
        $outcome->save();

        return response()->json([
            'status' => '200',
            'data'=> $outcome,
            'message' => 'Outcome created successfully', 'outcome' => $outcome], 201); // Return the created outcome with a 201 Created status code
    }
    public function update(Request $request, $id)
    {
         $outcome = Outcome::find($id);
        if (!$outcome) {
            return response()->json([
                'status' => '404',
                'message' => 'Outcome not found'], 404); // Return a 404 Not Found status code if the outcome does not exist
        }
        $validator = Validator::make($request->all(), [
            'outcome' => 'required',
            // 'course_id' => 'required|exists:courses,id', // Ensure the course_id exists in the courses table
        ]);
        if ($validator->fails()) {
            return response()->json([
                'status' => '400',
                'errors' => $validator->errors()], 400); // Return validation errors with a 400 Bad Request status code
        }

        $outcome->text = $request->outcome;
        $outcome->save();

        return response()->json([
            'status' => '200',
            'data' => $outcome,
            'message' => 'Outcome updated successfully'
        ], 200); // Return the updated outcome with a 200 OK status code
    }
    public function destroy($id)
    {
        $outcome = Outcome::find($id);
        if (!$outcome) {
            return response()->json([
                'status' => '404',
                'message' => 'Outcome not found'], 404); // Return a 404 Not Found status code if the outcome does not exist
        }
        $outcome->delete();
        return response()->json([
            'status' => '200',
            'data' => $outcome,
            'message' => 'Outcome deleted successfully'
        ], 200); // Return a 200 OK status code if the outcome is deleted successfully
    }
    public function sortOutcomes(Request $request){
        if(!empty($request->outcomes)){
            foreach($request->outcomes as $key => $outcome){
                Outcome :: where('id', $outcome['id'])->update(['sort_order'=> $key]);
            }
        }
        return response()->json([
            'status' => '200',
            'data' => $outcome,
            'message' => 'Outcome Ordered saved successfully'
        ], 200); // Return a 200 OK status code if the outcome is deleted successfully
    }
}
