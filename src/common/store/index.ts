import {useDispatch, useSelector} from 'react-redux';
import type {RootState, AppDispatch} from '@common/store/store';

export {store} from '@common/store/store';
export type {RootState, AppDispatch} from '@common/store/store';

// Typed hooks — use these instead of plain useDispatch/useSelector
export const useAppDispatch = useDispatch.withTypes<AppDispatch>();
export const useAppSelector = useSelector.withTypes<RootState>();
