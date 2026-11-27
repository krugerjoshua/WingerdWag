import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'
import { ERROR_MESSAGES } from '../content/errorMessages'
import type { PreparedImage } from '../lib/imagePrep'
import { diagnosisService } from '../services'
import type { ApiError, Diagnosis } from '../types/diagnosis'

interface DiagnosisState {
    status: 'idle' | 'loading' | 'succeeded' | 'failed'
    diagnosis: Diagnosis | null
    error: ApiError | null
    currentRequestId: string | null
}

const initialState: DiagnosisState = {
    status: 'idle',
    diagnosis: null,
    error: null,
    currentRequestId: null,
}

export const runDiagnosis = createAsyncThunk(
    'diagnosis/run',
    (image: PreparedImage, { signal }) => diagnosisService.diagnose(image, signal),
)

const diagnosisSlice = createSlice({
    name: 'diagnosis',
    initialState,
    reducers: {
        reset: () => initialState,
    },
    extraReducers: (builder) => {
        builder
            .addCase(runDiagnosis.pending, (state, action) => {
                state.status = 'loading'
                state.diagnosis = null
                state.error = null
                state.currentRequestId = action.meta.requestId
            })
            .addCase(runDiagnosis.fulfilled, (state, action) => {
                if (action.meta.requestId !== state.currentRequestId) return
                const result = action.payload
                if (result.ok) {
                    state.status = 'succeeded'
                    state.diagnosis = result.data
                } else {
                    state.status = 'failed'
                    state.error = result.error
                }
            })
            .addCase(runDiagnosis.rejected, (state, action) => {
                if (action.meta.requestId !== state.currentRequestId) return
                if (action.meta.aborted) return initialState
                // The service should never throw for expected failures, so this is a bug path.
                state.status = 'failed'
                state.error = {
                    code: 'UPSTREAM_UNAVAILABLE',
                    message: ERROR_MESSAGES.UPSTREAM_UNAVAILABLE,
                }
            })
    },
})

export const { reset } = diagnosisSlice.actions
export default diagnosisSlice.reducer