import { useEffect, useState } from "react";
import api from "./api";
import type { WorkEntry } from "./types";

function App() {
  const [entries, setEntries] =
    useState<WorkEntry[]>([]);

  const [form, setForm] =
    useState({
      date: "",
      workType: "",
      volume: "",
      unit: "",
      performer: "",
    });

  const loadEntries =
    async () => {
      const res =
        await api.get(
          "/work-entries"
        );

      setEntries(res.data);
    };

  useEffect(() => {
    loadEntries();
  }, []);

  const handleSubmit =
    async (
      e: React.FormEvent
    ) => {
      e.preventDefault();

      await api.post(
        "/work-entries",
        form
      );

      loadEntries();
    };

  const remove =
    async (
      id: string
    ) => {
      await api.delete(
        `/work-entries/${id}`
      );

      loadEntries();
    };

  return (
    <div className="max-w-5xl mx-auto p-6">

      <h1 className="text-3xl font-bold mb-6">
        Construction Work Log
      </h1>

      <form
        onSubmit={
          handleSubmit
        }
        className="grid gap-3 mb-6"
      >
        <input
          type="date"
          required
          className="border p-2"
          onChange={(e)=>
            setForm({
              ...form,
              date:
                e.target.value,
            })
          }
        />

        <input
          placeholder="Work type"
          required
          className="border p-2"
          onChange={(e)=>
            setForm({
              ...form,
              workType:
                e.target.value,
            })
          }
        />

        <input
          type="number"
          required
          className="border p-2"
          onChange={(e)=>
            setForm({
              ...form,
              volume:
                e.target.value,
            })
          }
        />

        <input
          placeholder="Unit"
          required
          className="border p-2"
          onChange={(e)=>
            setForm({
              ...form,
              unit:
                e.target.value,
            })
          }
        />

        <input
          placeholder="Performer"
          required
          className="border p-2"
          onChange={(e)=>
            setForm({
              ...form,
              performer:
                e.target.value,
            })
          }
        />

        <button
          className="bg-blue-600 text-white p-2 rounded"
        >
          Save
        </button>
      </form>

      <table className="w-full border">
        <thead>
          <tr>
            <th>Date</th>
            <th>Work</th>
            <th>Volume</th>
            <th>Unit</th>
            <th>Performer</th>
            <th></th>
          </tr>
        </thead>

        <tbody>
          {entries.map(
            (entry) => (
              <tr
                key={
                  entry._id
                }
              >
                <td>
                  {
                    entry.date.slice(
                      0,
                      10
                    )
                  }
                </td>

                <td>
                  {
                    entry.workType
                  }
                </td>

                <td>
                  {
                    entry.volume
                  }
                </td>

                <td>
                  {
                    entry.unit
                  }
                </td>

                <td>
                  {
                    entry.performer
                  }
                </td>

                <td>
                  <button
                    onClick={() =>
                      remove(
                        entry._id
                      )
                    }
                    className="text-red-600"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            )
          )}
        </tbody>
      </table>
    </div>
  );
}

export default App;